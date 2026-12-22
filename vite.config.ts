import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'node:url';
import {defineConfig, loadEnv} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const PLACEHOLDER_ORIGIN = 'https://yourdomain.com';

function sanitizeSiteUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === 'MY_APP_URL') return null;

  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  if (
    withScheme.includes('localhost') ||
    withScheme.includes('127.0.0.1') ||
    withScheme.includes('[::1]')
  ) {
    return null;
  }

  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function resolveProductionSiteUrl(env: Record<string, string>): string | null {
  return (
    sanitizeSiteUrl(env.VITE_SITE_URL) ??
    sanitizeSiteUrl(env.VERCEL_PROJECT_PRODUCTION_URL) ??
    sanitizeSiteUrl(env.VERCEL_URL) ??
    sanitizeSiteUrl(env.APP_URL)
  );
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, rootDir, '');
  const siteUrl = resolveProductionSiteUrl(env);
  const gscToken = (env.VITE_GSC_VERIFICATION ?? '').trim();

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-seo-env-tags',
        transformIndexHtml(html: string): string {
          let next = html;
          if (siteUrl) {
            next = next.replaceAll(PLACEHOLDER_ORIGIN, siteUrl);
          }
          if (gscToken) {
            const metaTag = `<meta name="google-site-verification" content="${escapeHtmlAttr(gscToken)}" />`;
            if (/<meta\b[^>]*name=["']google-site-verification["'][^>]*>/i.test(next)) {
              next = next.replace(
                /<meta\b[^>]*name=["']google-site-verification["'][^>]*>/i,
                metaTag,
              );
            } else {
              next = next.replace('</head>', `    ${metaTag}\n  </head>`);
            }
          }
          return next;
        },
        closeBundle(error?: Error): void {
          if (error || !siteUrl) return;
          const distDir = path.resolve(rootDir, 'dist');
          for (const filename of ['robots.txt', 'sitemap.xml']) {
            const target = path.resolve(distDir, filename);
            if (fs.existsSync(target)) {
              const content = fs.readFileSync(target, 'utf8');
              fs.writeFileSync(
                target,
                content.replaceAll(PLACEHOLDER_ORIGIN, siteUrl),
                'utf8',
              );
            }
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Expose only the resolved public site origin (never private keys/secrets)
    define: siteUrl
      ? {'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl)}
      : undefined,
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

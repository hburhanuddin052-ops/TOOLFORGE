import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const tmpDir = path.join(rootDir, '.prerender-tmp');
const PLACEHOLDER_ORIGIN = 'https://yourdomain.com';

function sanitizeSiteUrl(raw) {
  if (!raw) return null;
  const trimmed = String(raw).trim().replace(/\/+$/, '');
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

function resolveSiteUrl() {
  return (
    sanitizeSiteUrl(process.env.VITE_SITE_URL) ??
    sanitizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    sanitizeSiteUrl(process.env.VERCEL_URL) ??
    sanitizeSiteUrl(process.env.APP_URL) ??
    PLACEHOLDER_ORIGIN
  );
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceOrInsertTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function applyHeadMeta(template, meta, origin) {
  const canonicalUrl = `${origin}${meta.canonicalPath}`;
  let out = template;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(meta.title)}</title>`);
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*name=["']description["'][^>]*>/is,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*name=["']robots["'][^>]*>/is,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<link\b[^>]*rel=["']canonical["'][^>]*>/is,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*property=["']og:type["'][^>]*>/is,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*property=["']og:title["'][^>]*>/is,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*property=["']og:description["'][^>]*>/is,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*property=["']og:url["'][^>]*>/is,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*property=["']og:image["'][^>]*>/is,
    `<meta property="og:image" content="${escapeHtmlAttr(meta.ogImage)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*property=["']og:image:alt["'][^>]*>/is,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`,
  );

  // Remove any stale article timestamps before re-applying for article routes
  out = out.replace(/\s*<meta\b[^>]*property=["']article:(published_time|modified_time)["'][^>]*>/gis, '');
  if (meta.publishedTime) {
    out = out.replace(
      '</head>',
      `    <meta property="article:published_time" content="${escapeHtmlAttr(meta.publishedTime)}" />\n  </head>`,
    );
  }
  if (meta.modifiedTime) {
    out = out.replace(
      '</head>',
      `    <meta property="article:modified_time" content="${escapeHtmlAttr(meta.modifiedTime)}" />\n  </head>`,
    );
  }

  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*name=["']twitter:title["'][^>]*>/is,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*name=["']twitter:description["'][^>]*>/is,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*name=["']twitter:image["'][^>]*>/is,
    `<meta name="twitter:image" content="${escapeHtmlAttr(meta.ogImage)}" />`,
  );
  out = replaceOrInsertTag(
    out,
    /<meta\b[^>]*name=["']twitter:image:alt["'][^>]*>/is,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`,
  );

  // Replace static homepage JSON-LD with exact route-specific JSON-LD graph
  const jsonLdScript = `<script type="application/ld+json" id="dynamic-page-jsonld">${JSON.stringify(meta.jsonLd)}</script>`;
  out = out.replace(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/is,
    jsonLdScript,
  );

  return out;
}

function getOutputFile(routePath) {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  return path.join(distDir, `${clean}.html`);
}

async function run() {
  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const template = fs.readFileSync(indexPath, 'utf8');
  const siteUrl = resolveSiteUrl();

  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });

  const bundlePath = path.join(tmpDir, 'entry-prerender.mjs');
  try {
    await esbuild.build({
      entryPoints: [path.join(rootDir, 'src/entry-prerender.tsx')],
      outfile: bundlePath,
      bundle: true,
      platform: 'node',
      format: 'esm',
      jsx: 'automatic',
      external: ['react', 'react-dom', 'react-dom/server', 'lucide-react'],
      define: {
        'import.meta.env': JSON.stringify({
          VITE_SITE_URL: siteUrl,
          VITE_NEWSLETTER_ENDPOINT: process.env.VITE_NEWSLETTER_ENDPOINT ?? '',
          VITE_GA_MEASUREMENT_ID: '',
        }),
      },
      logLevel: 'silent',
    });

    const mod = await import(`${pathToFileURL(bundlePath).href}?t=${Date.now()}`);
    const routes = mod.getAllPrerenderRoutes();

    for (const route of routes) {
      const { html, meta } = mod.renderRoute(route, siteUrl);
      let pageHtml = applyHeadMeta(template, meta, siteUrl);
      pageHtml = pageHtml.replace(
        '<div id="root"></div>',
        `<div id="root">${html}</div>`,
      );

      // Only preload the homepage hero WebP on the homepage to avoid wasted preloads elsewhere
      if (route.path !== '/') {
        pageHtml = pageHtml.replace(
          /\s*<link\b[^>]*rel=["']preload["'][^>]*industrial-hero\.webp["'][^>]*>/is,
          '',
        );
      }

      const targetFile = getOutputFile(route.path);
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });
      fs.writeFileSync(targetFile, pageHtml, 'utf8');
    }

    console.log(
      `[prerender] Generated ${routes.length} static HTML pages for origin ${siteUrl}`,
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

run().catch((error) => {
  console.error('[prerender] Failed:', error);
  process.exit(1);
});

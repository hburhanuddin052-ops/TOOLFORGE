interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fit?: 'cover' | 'contain';
  priority?: boolean;
  width?: number;
  height?: number;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/industrial-hero.jpg': { width: 1376, height: 768 },
  '/images/industrial-workshop.jpg': { width: 1376, height: 768 },
  '/images/manufacturing-facility.jpg': { width: 1376, height: 768 },
  '/images/angle-grinder.jpg': { width: 1200, height: 896 },
  '/images/circular-saw.jpg': { width: 1200, height: 896 },
  '/images/cutting-machine.jpg': { width: 1200, height: 896 },
  '/images/demolition-hammer.jpg': { width: 1200, height: 896 },
  '/images/electric-screwdriver.jpg': { width: 1200, height: 896 },
  '/images/impact-drill.jpg': { width: 1200, height: 896 },
  '/images/impact-wrench.jpg': { width: 1200, height: 896 },
  '/images/industrial-drilling-machine.jpg': { width: 1200, height: 896 },
  '/images/power-tool-accessories.jpg': { width: 1200, height: 896 },
  '/images/welding-machine.jpg': { width: 1200, height: 896 },
  '/images/blog-hero.jpg': { width: 1376, height: 768 },
  '/images/blog-maintenance.jpg': { width: 1200, height: 896 },
  '/images/blog-safety.jpg': { width: 1200, height: 896 },
  '/images/blog-drill-comparison.jpg': { width: 1200, height: 896 },
  '/images/blog-workshop-essentials.jpg': { width: 1200, height: 896 },
  '/images/blog-troubleshooting.jpg': { width: 1200, height: 896 },
};

function getWebpSource(src: string): string | null {
  if (src.startsWith('/images/') && src.endsWith('.jpg')) {
    return src.slice(0, -4) + '.webp';
  }
  return null;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fit = 'cover',
  priority = false,
  width,
  height,
}: SafeImageProps) {
  const dims = IMAGE_DIMENSIONS[src];
  const resolvedWidth = width ?? dims?.width;
  const resolvedHeight = height ?? dims?.height;
  const webpSrc = getWebpSource(src);

  const img = (
    <img
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );

  if (webpSrc) {
    return (
      <picture className="contents">
        <source srcSet={webpSrc} type="image/webp" />
        {img}
      </picture>
    );
  }

  return img;
}

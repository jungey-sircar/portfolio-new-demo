'use client';

import React, { useState } from 'react';

const PLACEHOLDER_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'><rect width='100%' height='100%' fill='#e2e8f0'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#475569' font-family='Merriweather, serif' font-size='24'>Image unavailable</text></svg>";

const PLACEHOLDER_URI = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(PLACEHOLDER_SVG)}`;

interface PortfolioImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  ariaHidden?: boolean;
  loading?: 'lazy' | 'eager';
}

export function PortfolioImage({
  src,
  alt,
  width,
  height,
  className,
  ariaHidden,
  loading = 'lazy',
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  const combinedClass = [className, failed ? 'image-fallback' : '']
    .filter(Boolean)
    .join(' ') || undefined;

  const resolvedAlt = failed && !alt.trim() ? 'Image unavailable' : alt;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={failed ? PLACEHOLDER_URI : src}
      alt={resolvedAlt}
      width={width}
      height={height}
      className={combinedClass}
      aria-hidden={ariaHidden}
      loading={loading}
      decoding="async"
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}

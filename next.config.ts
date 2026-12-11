import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index-2.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/publications/:slug.html',
        destination: '/publications/:slug',
        permanent: true,
      },
      {
        source: '/project.html',
        destination: '/project',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

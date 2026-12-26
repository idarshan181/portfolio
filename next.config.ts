import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The day of the build, for the site's own unit on the home page.
  env: { BUILT_AT: new Date().toISOString() },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'astfwqpuoa.ufs.sh',
      },
      {
        protocol: 'https',
        hostname: 'utfs.io',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'github.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.scdn.co',
      },
    ],
    localPatterns: [
      {
        pathname: '/**',
        search: '',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/projects', destination: '/work', permanent: true },
      { source: '/work/applied-ai', destination: '/work/digits-health', permanent: true },
      { source: '/resume', destination: '/about', permanent: true },
      { source: '/now', destination: '/#live', permanent: true },
      { source: '/dashboard', destination: '/#live', permanent: true },
    ];
  },
  // Next.js sets good cache rules for pages, hashed files and images. A rule for every path here would replace them.
  async headers() {
    return [{ source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] }];
  },
};
export default nextConfig;

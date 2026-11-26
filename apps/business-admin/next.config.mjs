/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  transpilePackages: ['@webin10/shared-types', '@webin10/validation'],
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  async rewrites() {
    return [
      {
        source: '/',
        destination: '/landing/index.html',
      },
    ];
  },
};

export default nextConfig;

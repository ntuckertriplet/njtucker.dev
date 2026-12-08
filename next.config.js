/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack5: true,
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1440],
  },
  webpack: (config) => {
    config.resolve.fallback = { fs: false };

    return config;
  },
  turbopack: {},
};

module.exports = nextConfig;

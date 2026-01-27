import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: isProd ? '/henry-web-memorial' : '',
  assetPrefix: isProd ? '/henry-web-memorial/' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

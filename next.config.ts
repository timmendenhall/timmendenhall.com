import type { NextConfig } from 'next';

const isProduction = process.env.NODE_ENV === 'production';
const basePath = process.env.PAGES_BASE_PATH ?? '';

const nextConfig: NextConfig = {
    devIndicators: false,
    output: isProduction ? 'export' : undefined,
    basePath,
    images: { unoptimized: isProduction },
    env: {
        // Exposed so files in /public (images, videos) can be prefixed correctly.
        NEXT_PUBLIC_BASE_PATH: basePath,
    },
};

export default nextConfig;

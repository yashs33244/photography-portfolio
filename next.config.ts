import type { NextConfig } from 'next'
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.itsyash.space' },
      { protocol: 'https', hostname: 'pub-18a0e0f57d1c424f99f76e81a5f187f9.r2.dev' },
    ],
  },
}
export default nextConfig

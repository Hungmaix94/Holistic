import type { NextConfig } from 'next'

import path from 'path'

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: path.join(__dirname, '../'),
  },
  images: {
    remotePatterns: [
      {
      protocol: 'https',
      hostname: 'api.holisticvn.com.au',
      pathname: '/**',
    }],
  },
}

export default nextConfig

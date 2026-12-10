const path = require('path');

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/ckb-global-map';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  sassOptions: {
    includePaths: [path.resolve(__dirname, 'src')],
    prependData: `@import 'styles/mixin.scss';`,
  },
  experimental: {
    esmExternals: 'loose'
  }
}

module.exports = nextConfig

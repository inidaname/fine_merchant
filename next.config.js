/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable import/order */
const { setupDevPlatform } = require('@cloudflare/next-on-pages/next-dev');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  // reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? {
      exclude: [ "error" ]
    } : false
  },
  async redirects() {
    return [
      {
        source: '/payments',
        destination: '/payments/transactions',
        permanent: true,
      },
      {
        source: '/accounts-wallets',
        destination: '/accounts-wallets/accounts',
        permanent: true,
      },
    ]
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [ "@svgr/webpack" ],
    });

    return config;
  },
  env: getEnvConfig(),
}

async function setUp() {
  if (process.env.NODE_ENV === 'development') {
    await setupDevPlatform();
  }
}

function getEnvConfig() {
  const environment = process.env.TARGET_ENV || process.env.NODE_ENV;
  try {
    return require(`./env-${environment}.json`);
  } catch (err) {
    return require("./env-development.json");
  }
}

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = setUp()

module.exports = withBundleAnalyzer(nextConfig)

module.exports = nextConfig;

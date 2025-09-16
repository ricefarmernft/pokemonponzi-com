// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/whitepaper.pdf',
        permanent: true,
      },
      {
        source: '/whitepaper',
        destination: '/whitepaper.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
/** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     domains: [
//       'wpbingo-adena.myshopify.com',
//       'www.pexels.com',
//       'example.com',
//       'encrypted-tbn0.gstatic.com',
//     ],
//   },
//   i18n: {
//     locales: ['en', 'az'],
//     defaultLocale: 'en',
//   }
// };

// next.config.js
const nextConfig = {
  // output: 'standalone', ❌ bu olmasın
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

module.exports = nextConfig;

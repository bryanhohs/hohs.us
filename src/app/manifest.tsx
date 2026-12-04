import type { MetadataRoute } from 'next'

export default function Manifest(): MetadataRoute.Manifest {
  return {
    lang: 'en-US',
    name: 'Bryan C. Hohs',
    short_name: 'Bryan Hohs',
    description: 'Bryan C. Hohs is CEO of his own business and a software developer specializing in creating innovative web applications.',
    id: '/?source=pwa',
    start_url: '/?source=pwa',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    icons: [
      {
        src: '/images/icon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/images/icon-72x72.png',
        sizes: '72x72',
        type: 'image/png',
      },
      {
        src: '/images/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/images/icon-128x128.png',
        sizes: '128x128',
        type: 'image/png',
      },
      {
        src: '/images/icon-144x144.png',
        sizes: '144x144',
        type: 'image/png',
      },
      {
        src: '/images/icon-152x152.png',
        sizes: '152x152',
        type: 'image/png',
      },
      {
        src: '/images/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/icon-256x256.png',
        sizes: '256x256',
        type: 'image/png',
      },
      {
        src: '/images/icon-384x384.png',
        sizes: '384x384',
        type: 'image/png',
      },
      {
        src: '/images/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}

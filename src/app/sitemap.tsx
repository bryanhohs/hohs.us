import type { MetadataRoute } from 'next'

export default function Sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.hohs.us',
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}

import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://trustedtensor.com/',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}

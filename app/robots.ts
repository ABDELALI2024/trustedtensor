import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://trustedtensor.com/sitemap.xml',
    host: 'https://trustedtensor.com',
  }
}

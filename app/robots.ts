import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dev-components'],
      },
    ],
    sitemap: 'https://zealousremedies.com/sitemap.xml',
  }
}

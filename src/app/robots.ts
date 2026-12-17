import type { MetadataRoute } from 'next';
import { PRIMARY_DOMAIN } from '../lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${PRIMARY_DOMAIN}/sitemap.xml`,
    host: PRIMARY_DOMAIN,
  };
}

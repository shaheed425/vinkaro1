import type { MetadataRoute } from 'next';
import { PRIMARY_DOMAIN, SITE_ROUTES } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return SITE_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: path === '/' ? PRIMARY_DOMAIN : `${PRIMARY_DOMAIN}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}

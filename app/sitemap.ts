import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = [
    '',
    '/inventory-management-software',
    '/material-requisition-software',
    '/stock-receiving-software',
    '/stock-request-approval-workflow',
    '/return-management',
    '/multi-location-inventory-management',
    '/industries',
    '/resources',
    '/contact',
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/contact' ? 0.9 : 0.8,
  }));
}

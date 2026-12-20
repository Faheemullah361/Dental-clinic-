import type { MetadataRoute } from 'next';
import { servicePaths } from '@/lib/services';
import { publicPaths, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicPaths, ...servicePaths].map((path) => ({
    url: new URL(path, `${siteUrl}/`).href,
    lastModified: '2026-12-20',
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }));
}

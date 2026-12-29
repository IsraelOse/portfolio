import type { MetadataRoute } from 'next';
import { featuredProjects } from '@/content/projects';
import { nav, site } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), '/forecasts/', ...featuredProjects.map((p) => `/projects/${p.slug}/`)].map((path) => ({ url: site.url + path }));
}

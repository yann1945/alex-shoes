import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://alexshoes.id';
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/#koleksi`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/#support`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/#lokasi`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ...PRODUCTS.map((p) => ({
      url: `${base}/#${p.id}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}

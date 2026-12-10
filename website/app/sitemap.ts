import type { MetadataRoute } from 'next';
import { blogPosts } from './blog/postsData';
import { SITE_URL } from './lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contest`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/waitlist`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date('2026-10-20'),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date('2026-11-22'),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((post) => post.slug !== 'template')
    .map((post) => {
      const parsedDate = Date.parse(post.date);
      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: Number.isNaN(parsedDate) ? new Date() : new Date(parsedDate),
        changeFrequency: 'monthly' as const,
        priority: post.featured ? 0.85 : 0.8,
      };
    });

  return [...staticRoutes, ...blogRoutes];
}

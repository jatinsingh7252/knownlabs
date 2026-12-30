import type { MetadataRoute } from "next";
import { getBlogs, SITE_URL } from "@/lib/supabase";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${SITE_URL}/projects`, lastModified: new Date(), priority: 0.9 },
    { url: `${SITE_URL}/blogs`, lastModified: new Date(), priority: 0.9 },
    { url: `${SITE_URL}/founder`, lastModified: new Date(), priority: 0.8 },
    { url: `${SITE_URL}/faq`, lastModified: new Date(), priority: 0.8 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: new Date(), priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: new Date(), priority: 0.4 },
  ];

  const blogs = await getBlogs();
  const blogRoutes: MetadataRoute.Sitemap = blogs.map((b) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(b.slug)}`,
    lastModified: b.published_at ? new Date(b.published_at) : new Date(),
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}

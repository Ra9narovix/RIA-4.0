import type { MetadataRoute } from "next";
import { getPostSlugs, getMdxPostSlugs } from "@/lib/blog";
import { prisma } from "@/lib/prisma";
import { getSiteUrl } from "@/lib/site-url";

const STATIC_PATHS = [
  "/",
  "/about",
  "/solutions",
  "/solutions/ria-repository",
  "/solutions/ria-tim",
  "/solutions/ria-scan",
  "/contact",
  "/demo",
  "/sectors",
  "/blog",
  "/blog/write",
  "/quiz",
  "/login",
  "/signup",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  let blogSlugs: string[] = [];
  try {
    blogSlugs = await getPostSlugs();
  } catch {
    try {
      blogSlugs = await getMdxPostSlugs();
    } catch {
      blogSlugs = [];
    }
  }

  const blogEntries: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  let quizRows: { slug: string; updatedAt: Date }[] = [];
  try {
    quizRows = await prisma.quiz.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true },
    });
  } catch {
    quizRows = [];
  }

  const quizEntries: MetadataRoute.Sitemap = quizRows.map((q) => ({
    url: `${base}/quiz/${q.slug}`,
    lastModified: q.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticEntries, ...blogEntries, ...quizEntries];
}

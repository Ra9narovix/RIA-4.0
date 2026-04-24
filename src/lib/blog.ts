import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { BlogCategory } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { parseBlogCategory, BLOG_CATEGORY_LABELS } from "@/lib/blog-categories";
import { mdxComponents } from "@/components/blog/mdx-components";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: BlogCategory;
  author?: string;
  categoryLabel: string;
  /** `mdx` = file in /content/blog; `community` = user-authored in DB */
  source?: "mdx" | "community";
};

async function readPostFile(slug: string): Promise<string> {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  return fs.readFile(filePath, "utf8");
}

/** Slugs for static MDX files only (used for generateStaticParams). */
export async function getMdxPostSlugs(): Promise<string[]> {
  try {
    const files = await fs.readdir(BLOG_DIR);
    return files
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

/** All article slugs: MDX files + database articles. */
export async function getPostSlugs(): Promise<string[]> {
  const mdx = await getMdxPostSlugs();
  const db = await prisma.blogArticle.findMany({ select: { slug: true } });
  return [...new Set([...mdx, ...db.map((d) => d.slug)])];
}

export async function postSlugExists(slug: string): Promise<boolean> {
  if ((await getMdxPostSlugs()).includes(slug)) return true;
  const row = await prisma.blogArticle.findUnique({
    where: { slug },
    select: { id: true },
  });
  return !!row;
}

function metaFromMatter(
  slug: string,
  data: Record<string, unknown>
): BlogPostMeta {
  const title = typeof data.title === "string" ? data.title : slug;
  const date =
    typeof data.date === "string" ? data.date : new Date().toISOString();
  const excerpt = typeof data.excerpt === "string" ? data.excerpt : "";
  const category = parseBlogCategory(data.category);
  const author = typeof data.author === "string" ? data.author : undefined;
  return {
    slug,
    title,
    date,
    excerpt,
    category,
    author,
    categoryLabel: BLOG_CATEGORY_LABELS[category],
    source: "mdx",
  };
}

async function getMdxPostsMeta(): Promise<BlogPostMeta[]> {
  const slugs = await getMdxPostSlugs();
  const metas: BlogPostMeta[] = [];

  for (const slug of slugs) {
    const raw = await readPostFile(slug);
    const { data } = matter(raw);
    metas.push(metaFromMatter(slug, data as Record<string, unknown>));
  }

  return metas;
}

export async function getAllPostsMeta(): Promise<BlogPostMeta[]> {
  const mdx = await getMdxPostsMeta();
  const rows = await prisma.blogArticle.findMany({
    include: {
      author: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const dbPosts: BlogPostMeta[] = rows.map((a) => ({
    slug: a.slug,
    title: a.title,
    date: a.createdAt.toISOString(),
    excerpt: a.excerpt,
    category: a.category,
    author: a.author.name?.trim() || a.author.email.split("@")[0] || undefined,
    categoryLabel: BLOG_CATEGORY_LABELS[a.category],
    source: "community",
  }));

  return [...mdx, ...dbPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function filterPosts(
  posts: BlogPostMeta[],
  q?: string | null,
  category?: string | null
): BlogPostMeta[] {
  let list = posts;
  if (category && category !== "all") {
    list = list.filter((p) => p.category === category);
  }
  const needle = q?.trim().toLowerCase();
  if (needle) {
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.excerpt.toLowerCase().includes(needle) ||
        p.categoryLabel.toLowerCase().includes(needle)
    );
  }
  return list;
}

export async function getPostBySlug(slug: string) {
  const mdxSlugs = await getMdxPostSlugs();
  if (mdxSlugs.includes(slug)) {
    const raw = await readPostFile(slug);
    const { content, frontmatter } = await compileMDX<{
      title?: string;
      date?: string;
      excerpt?: string;
      category?: string;
      author?: string;
    }>({
      source: raw,
      options: {
        parseFrontmatter: true,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      },
      components: mdxComponents,
    });

    const fm = frontmatter as Record<string, unknown>;
    const meta = metaFromMatter(slug, fm);
    return { content, meta };
  }

  const db = await prisma.blogArticle.findUnique({
    where: { slug },
    include: {
      author: { select: { name: true, email: true } },
    },
  });

  if (!db) {
    return null;
  }

  const meta: BlogPostMeta = {
    slug: db.slug,
    title: db.title,
    date: db.createdAt.toISOString(),
    excerpt: db.excerpt,
    category: db.category,
    author:
      db.author.name?.trim() || db.author.email.split("@")[0] || undefined,
    categoryLabel: BLOG_CATEGORY_LABELS[db.category],
    source: "community",
  };

  const { content } = await compileMDX({
    source: db.body,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
    components: mdxComponents,
  });

  return { content, meta };
}

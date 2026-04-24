import { BlogCategory } from "@/generated/prisma/enums";

export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  [BlogCategory.IOT]: "IoT",
  [BlogCategory.DIGITAL]: "Digital",
  [BlogCategory.AI]: "AI",
  [BlogCategory.BLOCKCHAIN]: "Blockchain",
  [BlogCategory.INDUSTRY]: "Industry",
  [BlogCategory.BIG_DATA]: "Big Data",
};

export const BLOG_CATEGORY_OPTIONS = (
  Object.keys(BLOG_CATEGORY_LABELS) as BlogCategory[]
).map((id) => ({ id, label: BLOG_CATEGORY_LABELS[id] }));

/** Parse category from MDX frontmatter (flexible strings) */
export function parseBlogCategory(raw: unknown): BlogCategory {
  if (typeof raw !== "string") {
    return BlogCategory.INDUSTRY;
  }
  const t = raw.trim();
  const upper = t.toUpperCase().replace(/[\s-]+/g, "_");
  if (upper === "BIGDATA") return BlogCategory.BIG_DATA;
  if (upper in BlogCategory) {
    return BlogCategory[upper as keyof typeof BlogCategory];
  }
  const lower = t.toLowerCase();
  const fuzzy: Record<string, BlogCategory> = {
    iot: BlogCategory.IOT,
    digital: BlogCategory.DIGITAL,
    ai: BlogCategory.AI,
    blockchain: BlogCategory.BLOCKCHAIN,
    industry: BlogCategory.INDUSTRY,
    "big data": BlogCategory.BIG_DATA,
    big_data: BlogCategory.BIG_DATA,
    bigdata: BlogCategory.BIG_DATA,
  };
  return fuzzy[lower] ?? BlogCategory.INDUSTRY;
}

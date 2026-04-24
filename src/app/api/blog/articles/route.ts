import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { BlogCategory } from "@/generated/prisma/enums";
import { slugifyBlogSlug, BLOG_SLUG_PATTERN } from "@/lib/blog-slug";
import { getMdxPostSlugs } from "@/lib/blog";

const categorySchema = z.enum([
  BlogCategory.IOT,
  BlogCategory.DIGITAL,
  BlogCategory.AI,
  BlogCategory.BLOCKCHAIN,
  BlogCategory.INDUSTRY,
  BlogCategory.BIG_DATA,
]);

const createSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(120),
  excerpt: z.string().min(1).max(500),
  body: z.string().min(1).max(100000),
  category: categorySchema,
});

export async function POST(req: Request) {
  let userId: string;
  try {
    const payload = requireAuth(req);
    userId = payload.userId;
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { title, excerpt, body, category } = parsed.data;
  const slug = slugifyBlogSlug(parsed.data.slug);

  if (!BLOG_SLUG_PATTERN.test(slug)) {
    return NextResponse.json(
      { error: "Invalid slug. Use lowercase letters, numbers, and hyphens only." },
      { status: 400 }
    );
  }

  const mdxSlugs = await getMdxPostSlugs();
  if (mdxSlugs.includes(slug)) {
    return NextResponse.json(
      { error: "This slug is reserved by a built-in article. Choose another." },
      { status: 409 }
    );
  }

  const taken = await prisma.blogArticle.findUnique({ where: { slug } });
  if (taken) {
    return NextResponse.json(
      { error: "An article with this slug already exists." },
      { status: 409 }
    );
  }

  const article = await prisma.blogArticle.create({
    data: {
      slug,
      title: title.trim(),
      excerpt: excerpt.trim(),
      body: body.trim(),
      category,
      authorId: userId,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);

  return NextResponse.json({ article: { id: article.id, slug: article.slug } }, {
    status: 201,
  });
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getMdxPostSlugs } from "@/lib/blog";
import { BlogComments } from "@/components/blog/BlogComments";
import { BLOG_CATEGORY_LABELS } from "@/lib/blog-categories";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { openGraphLocale } from "@/lib/page-seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** User-authored posts are created at runtime; only MDX files are prebuilt. */
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getMdxPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [post, locale] = await Promise.all([
    getPostBySlug(slug),
    getServerLocale(),
  ]);
  if (!post) {
    return { title: "Article" };
  }
  const { meta } = post;
  return {
    title: meta.title,
    description: meta.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.excerpt,
      url: `/blog/${slug}`,
      locale: openGraphLocale(locale),
      publishedTime: meta.date,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.excerpt,
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const locale = await getServerLocale();
  const messages = getMessages(locale);
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { content, meta } = post;
  const date = new Date(meta.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen bg-background">
      <article className="max-w-3xl mx-auto px-4 py-12 md:py-16">
        <Link
          href="/blog"
          className="inline-flex font-sans text-sm text-primary hover:underline mb-8"
        >
          ← {messages.pages.blog.backToBlog}
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {BLOG_CATEGORY_LABELS[meta.category]}
            </p>
            {meta.source === "community" && (
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {locale === "fr" ? "Communauté" : locale === "ar" ? "مجتمعي" : "Community"}
              </span>
            )}
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            {meta.title}
          </h1>
          <div className="flex flex-wrap gap-3 text-sm text-muted font-sans">
            <time dateTime={meta.date}>{date}</time>
            {meta.author && <span>· {meta.author}</span>}
          </div>
        </header>

        <div className="max-w-none">{content}</div>

        <BlogComments postSlug={slug} />
      </article>
    </main>
  );
}

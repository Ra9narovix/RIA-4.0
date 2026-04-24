import type { Metadata } from "next";
import { filterPosts, getAllPostsMeta } from "@/lib/blog";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { BLOG_CATEGORY_OPTIONS } from "@/lib/blog-categories";
import { BlogToolbar } from "@/components/blog/BlogToolbar";
import { Button } from "@/components/ui/Button";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("blog", locale);
}

type PageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function BlogPage({ searchParams }: PageProps) {
  const locale = await getServerLocale();
  const messages = getMessages(locale);
  const { q, category } = await searchParams;
  const all = await getAllPostsMeta();
  const posts = filterPosts(all, q ?? null, category ?? null);

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-surface-alt to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">
            {messages.pages.blog.badge}
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            {messages.pages.blog.title}
          </h1>
          <p className="font-sans text-lg text-muted max-w-2xl">
            {messages.pages.blog.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <BlogToolbar />
        <form
          action="/blog"
          method="get"
          className="flex flex-col lg:flex-row gap-4 mb-10 items-stretch lg:items-end"
        >
          <label className="flex-1 font-sans text-sm">
            <span className="block text-muted mb-1">{messages.pages.blog.searchArticles}</span>
            <input
              type="search"
              name="q"
              defaultValue={q ?? ""}
              placeholder="Title or excerpt…"
              className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-foreground"
            />
          </label>
          <label className="font-sans text-sm w-full lg:w-56">
            <span className="block text-muted mb-1">{messages.pages.blog.category}</span>
            <select
              name="category"
              defaultValue={category ?? "all"}
              className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-foreground"
            >
              <option value="all">{messages.pages.blog.allCategories}</option>
              {BLOG_CATEGORY_OPTIONS.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" className="lg:mb-0">
            {messages.pages.blog.applyFilters}
          </Button>
        </form>

        {posts.length === 0 ? (
          <p className="font-sans text-muted">
            {messages.pages.blog.noResults}
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

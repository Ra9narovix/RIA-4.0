import type { Metadata } from "next";
import { BlogWriteForm } from "@/components/blog/BlogWriteForm";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("blogWrite", locale);
}

export default async function BlogWritePage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-surface-alt to-background border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            {messages.pages.blog.writeTitle}
          </h1>
          <p className="font-sans text-muted">
            {messages.pages.blog.writeSubtitle}
          </p>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 py-10 pb-20">
        <BlogWriteForm />
      </section>
    </main>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { BlogCategory } from "@/generated/prisma/enums";
import { BLOG_CATEGORY_OPTIONS } from "@/lib/blog-categories";
import { slugifyBlogSlug } from "@/lib/blog-slug";
import { useAuth } from "@/lib/use-auth";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";

export function BlogWriteForm() {
  const router = useRouter();
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  const { token, isAuthenticated, isLoading } = useAuth();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<BlogCategory>(
    BlogCategory.INDUSTRY
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login?redirect=/blog/write");
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (!slugTouched && title.trim()) {
      setSlug(slugifyBlogSlug(title));
    }
  }, [title, slugTouched]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/blog/articles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          slug,
          excerpt,
          body,
          category,
        }),
      });
      const data = (await res.json()) as { error?: string; article?: { slug: string } };
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not publish");
        return;
      }
      if (data.article?.slug) {
        router.push(`/blog/${data.article.slug}`);
        router.refresh();
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <p className="font-sans text-muted">{t("Loading…", "Chargement…", "جارٍ التحميل…")}</p>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Card variant="outlined" className="p-6 md:p-8">
      <form onSubmit={onSubmit} className="space-y-6">
        <label className="block font-sans text-sm">
          <span className="block text-muted mb-1">{t("Title", "Titre", "العنوان")}</span>
          <input
            required
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
          />
        </label>
        <label className="block font-sans text-sm">
          <span className="block text-muted mb-1">{t("URL slug", "Slug d'URL", "الرابط المختصر")}</span>
          <input
            required
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 font-mono text-sm"
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
            maxLength={120}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            title="Lowercase letters, numbers, and hyphens only"
          />
          <span className="text-xs text-muted mt-1 block">
            {t(
              "Auto-filled from title; edit if you want a custom URL.",
              "Rempli automatiquement à partir du titre ; modifiez si vous souhaitez une URL personnalisée.",
              "يتم إنشاؤه تلقائيًا من العنوان؛ عدّله إن رغبت برابط مخصص."
            )}
          </span>
        </label>
        <label className="block font-sans text-sm">
          <span className="block text-muted mb-1">{t("Category", "Catégorie", "الفئة")}</span>
          <select
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5"
            value={category}
            onChange={(e) => setCategory(e.target.value as BlogCategory)}
          >
            {BLOG_CATEGORY_OPTIONS.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="block font-sans text-sm">
          <span className="block text-muted mb-1">{t("Excerpt", "Résumé", "ملخص")}</span>
          <textarea
            required
            rows={3}
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            maxLength={500}
          />
        </label>
        <label className="block font-sans text-sm">
          <span className="block text-muted mb-1">{t("Body (Markdown / MDX)", "Contenu (Markdown / MDX)", "المحتوى (Markdown / MDX)")}</span>
          <textarea
            required
            rows={16}
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 font-mono text-sm"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={t(
              "Use headings, lists, **bold**, and code blocks as needed.",
              "Utilisez des titres, listes, **gras** et blocs de code si nécessaire.",
              "استخدم العناوين والقوائم و **الخط العريض** وكتل الشيفرة عند الحاجة."
            )}
          />
        </label>
        {error && (
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={submitting}>
            {submitting
              ? t("Publishing…", "Publication…", "جارٍ النشر…")
              : t("Publish article", "Publier l'article", "نشر المقال")}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/blog")}
          >
            {t("Cancel", "Annuler", "إلغاء")}
          </Button>
        </div>
      </form>
    </Card>
  );
}

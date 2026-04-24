"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BlogCategory } from "@/generated/prisma/enums";
import {
  BLOG_CATEGORY_LABELS,
  BLOG_CATEGORY_OPTIONS,
} from "@/lib/blog-categories";
import { useAuth } from "@/lib/use-auth";
import { useI18n } from "@/components/i18n/I18nProvider";

type CommentRow = {
  id: string;
  postSlug: string;
  authorName: string;
  body: string;
  category: BlogCategory;
  createdAt: string;
};

type Props = {
  postSlug: string;
};

async function parseJsonBody(
  res: Response
): Promise<Record<string, unknown> | null> {
  const text = await res.text();
  if (!text.trim()) return null;
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function BlogComments({ postSlug }: Props) {
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  const { token, isAuthenticated, isLoading } = useAuth();
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQ, setSearchQ] = useState("");
  const [appliedQ, setAppliedQ] = useState("");

  const [body, setBody] = useState("");
  const [newCategory, setNewCategory] = useState<BlogCategory>(
    BlogCategory.INDUSTRY
  );
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ postSlug });
    if (filterCategory !== "all") params.set("category", filterCategory);
    if (appliedQ.trim()) params.set("q", appliedQ.trim());
    const res = await fetch(`/api/blog/comments?${params.toString()}`);
    const data = await parseJsonBody(res);
    if (res.ok && data && Array.isArray(data.comments)) {
      setComments(data.comments as CommentRow[]);
    } else {
      setComments([]);
    }
    setLoading(false);
  }, [postSlug, filterCategory, appliedQ]);

  useEffect(() => {
    void load();
  }, [load]);

  const onSubmitComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) {
      setFormError(t("You must be logged in to comment.", "Vous devez être connecté pour commenter.", "يجب تسجيل الدخول للتعليق."));
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/blog/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          postSlug,
          body: body.trim(),
          category: newCategory,
        }),
      });
      const data = await parseJsonBody(res);
      if (!res.ok) {
        setFormError(
          typeof data?.error === "string"
            ? data.error
            : `Could not post comment (${res.status})`
        );
        return;
      }
      setBody("");
      await load();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
        {t("Comments", "Commentaires", "التعليقات")}
      </h2>

      <Card variant="outlined" className="mb-10">
        <p className="font-sans text-sm text-muted mb-4">
          {t(
            "Filter comments by topic and search within this thread.",
            "Filtrez les commentaires par thème et effectuez une recherche.",
            "فلتر التعليقات حسب الموضوع وابحث داخل النقاش."
          )}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
          <label className="flex-1 font-sans text-sm">
            <span className="block text-muted mb-1">{t("Category", "Catégorie", "الفئة")}</span>
            <select
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">{t("All topics", "Tous les sujets", "كل المواضيع")}</option>
              {BLOG_CATEGORY_OPTIONS.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex-[2] font-sans text-sm">
            <span className="block text-muted mb-1">{t("Search in comments", "Rechercher dans les commentaires", "ابحث في التعليقات")}</span>
            <input
              type="search"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder={t("Author or text…", "Auteur ou texte…", "الكاتب أو النص…")}
            />
          </label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setAppliedQ(searchQ)}
          >
            {t("Apply", "Appliquer", "تطبيق")}
          </Button>
        </div>
      </Card>

      {loading ? (
        <p className="font-sans text-muted text-sm">
          {t("Loading comments…", "Chargement des commentaires…", "جارٍ تحميل التعليقات…")}
        </p>
      ) : comments.length === 0 ? (
        <p className="font-sans text-muted text-sm mb-10">
          {t(
            "No comments match your filters yet. Be the first to contribute below.",
            "Aucun commentaire ne correspond à vos filtres. Soyez le premier à contribuer.",
            "لا توجد تعليقات مطابقة للفلاتر. كن أول من يشارك."
          )}
        </p>
      ) : (
        <ul className="space-y-4 mb-10">
          {comments.map((c) => (
            <li key={c.id}>
              <Card variant="default">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {BLOG_CATEGORY_LABELS[c.category]}
                  </span>
                  <span className="text-xs text-muted">
                    {new Date(c.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="font-sans text-sm font-semibold text-foreground mb-1">
                  {c.authorName}
                </p>
                <p className="font-sans text-sm text-foreground/90 whitespace-pre-wrap">
                  {c.body}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {!isLoading && !isAuthenticated && (
        <Card variant="elevated" className="mb-10">
          <p className="font-sans text-sm text-muted mb-4">
            {t(
              "Log in with a user or admin account to post comments and choose a topic category.",
              "Connectez-vous (utilisateur ou admin) pour commenter et choisir une catégorie.",
              "سجّل الدخول (مستخدم أو مسؤول) للتعليق واختيار الفئة."
            )}
          </p>
          <Link
            href={`/login?redirect=/blog/${postSlug}`}
            className="inline-flex items-center justify-center rounded-xl font-medium transition-all px-3 py-1.5 text-sm bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {t("Log in", "Connexion", "تسجيل الدخول")}
          </Link>
        </Card>
      )}

      {!isLoading && isAuthenticated && (
        <Card variant="elevated">
          <h3 className="font-heading text-lg font-semibold mb-4">
            {t("Add a comment", "Ajouter un commentaire", "أضف تعليقًا")}
          </h3>
          <p className="font-sans text-sm text-muted mb-4">
            {t(
              "Your name is taken from your account profile.",
              "Votre nom provient de votre profil.",
              "يتم أخذ اسمك من ملف حسابك."
            )}
          </p>
          <form onSubmit={onSubmitComment} className="space-y-4">
            <label className="block font-sans text-sm">
              <span className="block text-muted mb-1">{t("Topic", "Thème", "الموضوع")}</span>
              <select
                className="w-full rounded-lg border border-border bg-background px-3 py-2"
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as BlogCategory)
                }
              >
                {BLOG_CATEGORY_OPTIONS.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block font-sans text-sm">
              <span className="block text-muted mb-1">{t("Message", "Message", "الرسالة")}</span>
              <textarea
                required
                rows={4}
                className="w-full rounded-lg border border-border bg-background px-3 py-2"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                maxLength={5000}
              />
            </label>
            {formError && (
              <p className="text-sm text-error" role="alert">
                {formError}
              </p>
            )}
            <Button type="submit" disabled={submitting}>
              {submitting
                ? t("Posting…", "Publication…", "جارٍ النشر…")
                : t("Post comment", "Publier", "نشر التعليق")}
            </Button>
          </form>
        </Card>
      )}
    </section>
  );
}

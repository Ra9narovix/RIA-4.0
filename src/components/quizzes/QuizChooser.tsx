"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/use-auth";
import { useI18n } from "@/components/i18n/I18nProvider";

type QuizListItem = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  type: "PRE_DIAGNOSTIC" | "AUTO_EVALUATION" | "COMPLETE_DIAGNOSTIC";
};

const typeLabel: Record<QuizListItem["type"], string> = {
  PRE_DIAGNOSTIC: "Pre-Diagnostic",
  AUTO_EVALUATION: "Auto-Evaluation",
  COMPLETE_DIAGNOSTIC: "Complete Diagnostic",
};

export function QuizChooser() {
  const { messages, locale } = useI18n();
  const { isLoading, isAuthenticated, token } = useAuth();
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  const canFetch = useMemo(() => !isLoading && isAuthenticated && !!token, [
    isLoading,
    isAuthenticated,
    token,
  ]);

  useEffect(() => {
    if (!canFetch) return;
    setIsFetching(true);
    setError(null);

    fetch("/api/quizzes", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load quizzes");
        setQuizzes(json.data || []);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setIsFetching(false));
  }, [canFetch, token]);

  if (isLoading) {
    return (
      <Card variant="outlined" className="p-8 text-center">
        <p className="font-sans text-muted">{messages.common.loading}</p>
      </Card>
    );
  }

  if (!isAuthenticated) {
    return (
      <Card variant="outlined" className="p-8 text-center">
        <h1 className="font-heading text-3xl font-bold mb-3">{messages.quiz.chooseTitle}</h1>
        <p className="font-sans text-muted mb-6">
          {messages.common.loginRequired}
        </p>
        <Link href="/login">
          <Button size="lg">{messages.auth.login}</Button>
        </Link>
      </Card>
    );
  }

  return (
    <>
      <div className="text-center mb-10">
        <h1 className="font-heading text-4xl font-bold mb-3">{messages.quiz.chooseTitle}</h1>
        <p className="font-sans text-muted max-w-2xl mx-auto">
          {messages.quiz.chooseSubtitle}
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-error/30 bg-error/10 px-4 py-3">
          <p className="font-sans text-sm text-error">{error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {isFetching &&
          Array.from({ length: 3 }).map((_, idx) => (
            <Card key={idx} variant="outlined" className="p-6">
              <div className="h-4 bg-border/40 rounded w-2/3 mb-3" />
              <div className="h-3 bg-border/30 rounded w-full mb-2" />
              <div className="h-3 bg-border/30 rounded w-5/6 mb-6" />
              <div className="h-10 bg-border/30 rounded-xl w-full" />
            </Card>
          ))}

        {!isFetching &&
          quizzes.map((q) => (
            <Card key={q.id} variant="interactive" className="p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-sans px-2.5 py-1 rounded-full border border-border bg-surface">
                  {locale === "fr"
                    ? q.type === "PRE_DIAGNOSTIC"
                      ? "Pré-diagnostic"
                      : q.type === "AUTO_EVALUATION"
                        ? "Auto-évaluation"
                        : "Diagnostic complet"
                    : locale === "ar"
                      ? q.type === "PRE_DIAGNOSTIC"
                        ? "تشخيص أولي"
                        : q.type === "AUTO_EVALUATION"
                          ? "تقييم ذاتي"
                          : "تشخيص شامل"
                      : typeLabel[q.type]}
                </span>
              </div>
              <h2 className="font-heading text-lg font-bold">{q.title}</h2>
              <p className="font-sans text-sm text-muted mt-2 line-clamp-4">
                {q.description}
              </p>
              <div className="mt-6">
                <Link href={`/quiz/${q.slug}`}>
                  <Button fullWidth>{messages.quiz.startQuiz}</Button>
                </Link>
              </div>
            </Card>
          ))}
      </div>
    </>
  );
}


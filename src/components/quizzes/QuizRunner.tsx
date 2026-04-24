"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/use-auth";
import { useI18n } from "@/components/i18n/I18nProvider";

type Quiz = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  type: "PRE_DIAGNOSTIC" | "AUTO_EVALUATION" | "COMPLETE_DIAGNOSTIC";
  sections: Array<{
    id: string;
    title: string;
    description: string | null;
    order: number;
    weight: number | null;
    questions: Array<{
      id: string;
      prompt: string;
      order: number;
      choices: Array<{ id: string; label: string; value: number; order: number }>;
    }>;
  }>;
};

type Attempt = {
  id: string;
  totalScore: number | null;
  sectionScores: Record<string, any> | null;
  quiz: { slug: string; title: string; type: Quiz["type"] };
};

export function QuizRunner({ slug }: { slug: string }) {
  const { messages } = useI18n();
  const { isLoading, isAuthenticated, token } = useAuth();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [eligibility, setEligibility] = useState<{
    completedAttempts: number;
    allowedAttempts: number;
    remainingAttempts: number;
    hasPendingRequest: boolean;
  } | null>(null);
  const [requestingAttempt, setRequestingAttempt] = useState(false);

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const allQuestions = useMemo(() => {
    if (!quiz) return [];
    return quiz.sections.flatMap((s) => s.questions);
  }, [quiz]);

  const answeredCount = useMemo(
    () => Object.keys(answers).length,
    [answers]
  );

  useEffect(() => {
    if (isLoading || !isAuthenticated || !token) return;
    setLoadingQuiz(true);
    setError(null);
    fetch(`/api/quizzes/${slug}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load quiz");
        setQuiz(json.data);
        setEligibility(json.eligibility ?? null);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoadingQuiz(false));
  }, [slug, isLoading, isAuthenticated, token]);

  const onSelectChoice = (questionId: string, choiceId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: choiceId }));
  };

  const onSubmit = async () => {
    if (!quiz || !token) return;
    setSubmitting(true);
    setError(null);

    try {
      // ensure all questions answered
      const missing = allQuestions.filter((q) => !answers[q.id]);
      if (missing.length) {
        throw new Error(
          `${messages.quiz.progress}: ${allQuestions.length - missing.length} / ${allQuestions.length}`
        );
      }

      const payload = {
        answers: allQuestions.map((q) => ({
          questionId: q.id,
          choiceId: answers[q.id],
        })),
      };

      const res = await fetch(`/api/quizzes/${slug}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (res.status === 403) {
          setEligibility((prev) =>
            prev
              ? { ...prev, remainingAttempts: 0 }
              : {
                  completedAttempts: 1,
                  allowedAttempts: 1,
                  remainingAttempts: 0,
                  hasPendingRequest: false,
                }
          );
        }
        throw new Error(json.error || "Failed to submit quiz");
      }

      setAttempt(json.data);
      setEligibility((prev) =>
        prev
          ? {
              ...prev,
              completedAttempts: prev.completedAttempts + 1,
              remainingAttempts: Math.max(prev.remainingAttempts - 1, 0),
            }
          : prev
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  const requestAnotherAttempt = async () => {
    if (!token) return;
    setRequestingAttempt(true);
    setError(null);
    try {
      const res = await fetch(`/api/quizzes/${slug}/request-attempt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({}),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to request");
      setEligibility((prev) =>
        prev ? { ...prev, hasPendingRequest: true } : prev
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally {
      setRequestingAttempt(false);
    }
  };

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

  if (attempt) {
    const sectionEntries = attempt.sectionScores
      ? Object.values(attempt.sectionScores)
      : [];

    return (
      <Card variant="outlined" className="p-6 md:p-10">
        <h1 className="font-heading text-3xl font-bold mb-2">
          {messages.quiz.results} — {attempt.quiz.title}
        </h1>
        <p className="font-sans text-muted mb-6">
          {messages.quiz.saved}
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Card variant="default" className="p-5">
            <p className="font-sans text-xs text-muted">{messages.quiz.globalScore}</p>
            <p className="font-heading text-3xl font-bold">
              {attempt.totalScore ?? "-"}
              {attempt.quiz.type === "COMPLETE_DIAGNOSTIC" ? " / 5" : ""}
            </p>
          </Card>
          <Card variant="default" className="p-5">
            <p className="font-sans text-xs text-muted">{messages.quiz.attemptId}</p>
            <p className="font-sans text-sm break-all">{attempt.id}</p>
          </Card>
        </div>

        {sectionEntries.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold">{messages.quiz.sectionBreakdown}</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {sectionEntries.map((s: any, idx: number) => (
                <Card key={idx} variant="default" className="p-5">
                  <p className="font-heading font-semibold">{s.title}</p>
                  <p className="font-sans text-sm text-muted mt-1">
                    Raw: {s.rawScore} / {s.maxScore}
                    {typeof s.average === "number" ? ` • Avg: ${s.average}` : ""}
                    {typeof s.weight === "number" && s.weight > 0
                      ? ` • Weight: ${Math.round(s.weight * 100)}%`
                      : ""}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link href="/quiz" className="w-full sm:w-auto">
            <Button variant="outline" fullWidth>
              {messages.quiz.backToQuizzes}
            </Button>
          </Link>
          <Link href="/" className="w-full sm:w-auto">
            <Button fullWidth>{messages.common.home}</Button>
          </Link>
        </div>
      </Card>
    );
  }

  if (loadingQuiz) {
    return (
      <Card variant="outlined" className="p-8 text-center">
        <p className="font-sans text-muted">{messages.quiz.loadingQuiz}</p>
      </Card>
    );
  }

  if (!quiz) {
    return (
      <Card variant="outlined" className="p-8 text-center">
        <h1 className="font-heading text-2xl font-bold mb-2">{messages.quiz.quizNotFound}</h1>
        <p className="font-sans text-muted mb-6">
          {error || "This quiz may not be seeded yet."}
        </p>
        <Link href="/quiz">
          <Button variant="outline">{messages.common.back}</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card variant="outlined" className="p-6 md:p-10">
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-3xl font-bold">{quiz.title}</h1>
          {quiz.description && (
            <p className="font-sans text-muted">{quiz.description}</p>
          )}
          <p className="font-sans text-sm text-muted">
            {messages.quiz.progress}: {answeredCount} / {allQuestions.length}
          </p>
          {eligibility && (
            <p className="font-sans text-sm text-muted">
              {messages.quiz.attemptsUsed}: {eligibility.completedAttempts} /{" "}
              {eligibility.allowedAttempts}
            </p>
          )}
        </div>
      </Card>

      {error && (
        <div className="rounded-xl border border-error/30 bg-error/10 px-4 py-3">
          <p className="font-sans text-sm text-error">{error}</p>
        </div>
      )}

      {quiz.sections.map((section) => (
        <Card key={section.id} variant="outlined" className="p-6 md:p-8">
          <h2 className="font-heading text-xl font-bold">
            {section.order}. {section.title}
          </h2>
          {section.description && (
            <p className="font-sans text-muted mt-1">{section.description}</p>
          )}

          <div className="mt-6 space-y-6">
            {section.questions.map((q) => (
              <div key={q.id} className="space-y-3">
                <p className="font-sans font-medium">
                  {section.order}.{q.order} {q.prompt}
                </p>
                <div className="grid gap-2">
                  {q.choices.map((c) => {
                    const checked = answers[q.id] === c.id;
                    return (
                      <label
                        key={c.id}
                        className={`flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                          checked
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={c.id}
                          checked={checked}
                          onChange={() => onSelectChoice(q.id, c.id)}
                          className="mt-1 accent-primary"
                        />
                        <div className="flex-1">
                          <p className="font-sans text-sm">{c.label}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}

      <div className="sticky bottom-4">
        <Card variant="elevated" className="p-4 md:p-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-sans text-sm text-muted">
              {messages.quiz.progress} {answeredCount} / {allQuestions.length}
            </p>
            <Button
              size="lg"
              isLoading={submitting}
              onClick={onSubmit}
              disabled={
                submitting ||
                allQuestions.length === 0 ||
                (eligibility ? eligibility.remainingAttempts <= 0 : false)
              }
            >
              {messages.quiz.submitQuiz}
            </Button>
          </div>
          {eligibility && eligibility.remainingAttempts <= 0 && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="font-sans text-sm text-muted mb-3">
                You used your available attempt for this quiz.
              </p>
              {eligibility.hasPendingRequest ? (
                <p className="font-sans text-sm text-primary">
                  {messages.quiz.pendingRequest}
                </p>
              ) : (
                <Button
                  variant="outline"
                  isLoading={requestingAttempt}
                  onClick={requestAnotherAttempt}
                >
                  {messages.quiz.requestAttempt}
                </Button>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}


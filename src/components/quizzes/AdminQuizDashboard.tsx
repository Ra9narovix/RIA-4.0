"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/use-auth";
import { useI18n } from "@/components/i18n/I18nProvider";

type AttemptItem = {
  id: string;
  status: "IN_PROGRESS" | "COMPLETED";
  startedAt: string;
  completedAt: string | null;
  totalScore: number | null;
  sectionScores: any | null;
  quiz: { slug: string; title: string; type: string };
  user: { id: string; email: string; name: string | null; role: "ADMIN" | "USER" };
};

type RetakeRequestItem = {
  id: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  reason: string | null;
  createdAt: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
  quiz: { id: string; slug: string; title: string; type: string };
  user: { id: string; email: string; name: string | null; role: "ADMIN" | "USER" };
};

export function AdminQuizDashboard() {
  const { messages } = useI18n();
  const { isLoading, isAuthenticated, token, user } = useAuth();
  const [attempts, setAttempts] = useState<AttemptItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<any>(null);
  const [requests, setRequests] = useState<RetakeRequestItem[]>([]);

  const fetchAttempts = async () => {
    if (!token) return;
    setIsFetching(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/quizzes/attempts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load attempts");
      setAttempts(json.data || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setIsFetching(false);
    }
  };

  const fetchRequests = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/admin/quizzes/requests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load requests");
      setRequests(json.data || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load requests");
    }
  };

  useEffect(() => {
    if (isLoading || !isAuthenticated) return;
    fetchAttempts();
    fetchRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, isAuthenticated, token]);

  const onSeed = async () => {
    if (!token) return;
    setIsSeeding(true);
    setSeedResult(null);
    setError(null);
    try {
      const res = await fetch("/api/admin/quizzes/seed", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Seed failed");
      setSeedResult(json);
      await fetchAttempts();
      await fetchRequests();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Seed failed");
    } finally {
      setIsSeeding(false);
    }
  };

  const reviewRequest = async (id: string, action: "approve" | "reject") => {
    if (!token) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/quizzes/requests/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to review request");
      await fetchRequests();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to review request");
    }
  };

  const downloadAttempt = async (attemptId: string) => {
    if (!token) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/quizzes/attempts/${attemptId}/export`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Download failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `quiz-attempt-${attemptId}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Download failed");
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
        <h1 className="font-heading text-3xl font-bold mb-3">{messages.quiz.adminTitle}</h1>
        <p className="font-sans text-muted mb-6">{messages.common.loginRequired}</p>
        <Link href="/login">
          <Button size="lg">{messages.auth.login}</Button>
        </Link>
      </Card>
    );
  }

  if (user?.role !== "ADMIN") {
    return (
      <Card variant="outlined" className="p-8 text-center">
        <h1 className="font-heading text-3xl font-bold mb-3">Access denied</h1>
        <p className="font-sans text-muted mb-6">
          You must be an ADMIN to view this page.
        </p>
        <Link href="/">
          <Button variant="outline">Home</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold">Admin — Quizzes</h1>
          <p className="font-sans text-muted mt-1">
            {messages.quiz.adminSubtitle}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" isLoading={isSeeding} onClick={onSeed}>
            {messages.quiz.seedQuizzes}
          </Button>
          <Button variant="secondary" isLoading={isFetching} onClick={fetchAttempts}>
            {messages.quiz.refresh}
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-error/30 bg-error/10 px-4 py-3">
          <p className="font-sans text-sm text-error">{error}</p>
        </div>
      )}

      {seedResult && (
        <Card variant="outlined" className="p-5">
          <p className="font-heading font-semibold mb-2">Seed result</p>
          <pre className="text-xs bg-surface rounded-xl p-4 overflow-auto">
            {JSON.stringify(seedResult.results ?? seedResult, null, 2)}
          </pre>
        </Card>
      )}

      <Card variant="outlined" className="p-0 overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="font-heading text-xl font-bold">{messages.quiz.retakeRequests}</h2>
          <p className="font-sans text-sm text-muted">
            {requests.length} total requests
          </p>
        </div>
        <div className="overflow-auto">
          <table className="min-w-[900px] w-full text-left">
            <thead className="bg-surface">
              <tr className="text-xs font-sans text-muted">
                <th className="px-5 py-3">Created</th>
                <th className="px-5 py-3">Quiz</th>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="border-t border-border text-sm font-sans">
                  <td className="px-5 py-3 text-muted">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{r.quiz.title}</p>
                    <p className="text-xs text-muted">{r.quiz.type}</p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{r.user.name || r.user.email}</p>
                    <p className="text-xs text-muted">{r.user.email}</p>
                  </td>
                  <td className="px-5 py-3">{r.status}</td>
                  <td className="px-5 py-3">
                    {r.status === "PENDING" ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => reviewRequest(r.id, "approve")}
                        >
                          {messages.quiz.approve}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => reviewRequest(r.id, "reject")}
                        >
                          {messages.quiz.reject}
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted">{messages.quiz.reviewed}</span>
                    )}
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td className="px-5 py-10 text-center text-muted" colSpan={5}>
                    {messages.quiz.noRequests}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Card variant="outlined" className="p-0 overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="font-heading text-xl font-bold">{messages.quiz.attempts}</h2>
          <p className="font-sans text-sm text-muted">
            {attempts.length} total attempts
          </p>
        </div>

        <div className="overflow-auto">
          <table className="min-w-[900px] w-full text-left">
            <thead className="bg-surface">
              <tr className="text-xs font-sans text-muted">
                <th className="px-5 py-3">Completed</th>
                <th className="px-5 py-3">Quiz</th>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Attempt</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id} className="border-t border-border text-sm font-sans">
                  <td className="px-5 py-3 text-muted">
                    {a.completedAt ? new Date(a.completedAt).toLocaleString() : "-"}
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{a.quiz.title}</p>
                    <p className="text-xs text-muted">{a.quiz.type}</p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{a.user.name || a.user.email}</p>
                    <p className="text-xs text-muted">{a.user.email}</p>
                  </td>
                  <td className="px-5 py-3">{a.user.role}</td>
                  <td className="px-5 py-3 font-medium">
                    {a.totalScore ?? "-"}
                    {a.quiz.type === "COMPLETE_DIAGNOSTIC" ? " / 5" : ""}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted">{a.id}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadAttempt(a.id)}
                      >
                        {messages.quiz.downloadPdf}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {attempts.length === 0 && (
                <tr>
                  <td className="px-5 py-10 text-center text-muted" colSpan={6}>
                    {messages.quiz.noAttempts}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}


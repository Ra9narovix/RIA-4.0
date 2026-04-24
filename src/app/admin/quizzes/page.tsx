import type { Metadata } from "next";
import { AdminQuizDashboard } from "@/components/quizzes/AdminQuizDashboard";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    ...buildPageMetadata("adminQuizzes", locale),
    robots: { index: false, follow: false },
  };
}

export default async function AdminQuizzesPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium font-sans mb-4">
          {messages.pages.adminQuiz.badge}
        </span>
        <h1 className="font-heading text-4xl font-bold mb-3">
          {messages.pages.adminQuiz.title}
        </h1>
        <p className="font-sans text-muted max-w-2xl mx-auto">
          {messages.pages.adminQuiz.subtitle}
        </p>
      </div>
      <AdminQuizDashboard />
    </main>
  );
}


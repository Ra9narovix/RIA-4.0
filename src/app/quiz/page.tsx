import type { Metadata } from "next";
import { QuizChooser } from "@/components/quizzes/QuizChooser";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("quiz", locale);
}

export default async function QuizPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium font-sans mb-4">
          {messages.pages.quiz.badge}
        </span>
        <h1 className="font-heading text-4xl font-bold mb-3">
          {messages.pages.quiz.title}
        </h1>
        <p className="font-sans text-muted max-w-2xl mx-auto">
          {messages.pages.quiz.subtitle}
        </p>
      </div>
      <QuizChooser />
    </main>
  );
}


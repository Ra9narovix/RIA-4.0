import type { Metadata } from "next";
import { QuizRunner } from "@/components/quizzes/QuizRunner";
import { prisma } from "@/lib/prisma";
import { getServerLocale } from "@/lib/i18n-server";
import { openGraphLocale } from "@/lib/page-seo";
import type { Locale } from "@/lib/i18n";

type Props = {
  params: Promise<{ slug: string }>;
};

function quizFallbackDescription(locale: Locale): string {
  if (locale === "fr")
    return "Passez un quiz VIC-360 de diagnostic industriel.";
  if (locale === "ar") return "أكمل اختبار VIC-360 للتشخيص الصناعي.";
  return "Take a VIC-360 industrial diagnostic quiz.";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [quiz, locale] = await Promise.all([
    prisma.quiz.findUnique({
      where: { slug },
      select: { title: true, description: true },
    }),
    getServerLocale(),
  ]);
  const title = quiz?.title ?? `Quiz — ${slug}`;
  const description =
    quiz?.description?.trim() || quizFallbackDescription(locale);
  return {
    title,
    description,
    alternates: { canonical: `/quiz/${slug}` },
    openGraph: {
      title,
      description,
      url: `/quiz/${slug}`,
      locale: openGraphLocale(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function QuizSlugPage({ params }: Props) {
  const { slug } = await params;
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <QuizRunner slug={slug} />
    </main>
  );
}


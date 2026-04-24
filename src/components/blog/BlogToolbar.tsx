"use client";

import Link from "next/link";
import { useAuth } from "@/lib/use-auth";
import { useI18n } from "@/components/i18n/I18nProvider";

const btnPrimary =
  "inline-flex items-center justify-center rounded-xl font-medium transition-all px-3 py-1.5 text-sm bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const btnOutline =
  "inline-flex items-center justify-center rounded-xl font-medium transition-all px-3 py-1.5 text-sm border-2 border-primary text-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function BlogToolbar() {
  const { isAuthenticated, isLoading } = useAuth();
  const { messages } = useI18n();

  if (isLoading) {
    return (
      <div className="h-9 mb-10" aria-hidden />
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 mb-10">
      {isAuthenticated ? (
        <Link href="/blog/write" className={btnPrimary}>
          {messages.pages.blog.writeTitle}
        </Link>
      ) : (
        <Link href="/login?redirect=/blog/write" className={btnOutline}>
          {messages.auth.login} to write or comment
        </Link>
      )}
      <p className="font-sans text-sm text-muted">
        {messages.pages.blog.subtitle}
      </p>
    </div>
  );
}

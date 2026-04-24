import type { Metadata } from "next";
import { Suspense } from "react";
import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/components/forms/LoginForm";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("login", locale);
}

export default async function LoginPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <main>
      <section className="relative bg-gradient-to-br from-secondary to-secondary-light text-white py-20 md:py-28">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm font-sans mb-6">
            {messages.pages.login.badge}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            {messages.pages.login.title}
          </h1>
          <p className="font-sans text-white/70 text-lg">
            {messages.pages.login.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-xl mx-auto px-6 py-16 -mt-12 relative z-10">
        <Card variant="outlined" className="p-6 md:p-8">
          <h2 className="font-heading text-2xl font-bold mb-6 text-center">
            {messages.pages.login.formTitle}
          </h2>
          <Suspense fallback={<p className="text-center font-sans text-muted">Loading…</p>}>
            <LoginForm />
          </Suspense>

        </Card>
      </section>
    </main>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { type Locale, LOCALES } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
};

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const router = useRouter();

  const onChange = (next: string) => {
    if (!LOCALES.includes(next as Locale)) return;
    document.cookie = `ria_locale=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    router.refresh();
  };

  return (
    <label className="inline-flex items-center gap-2 text-sm font-sans">
      <span className="text-foreground/70">{label}</span>
      <select
        aria-label={label}
        className="rounded-md border border-border bg-background px-2 py-1 text-sm"
        value={locale}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="en">English</option>
        <option value="fr">Francais</option>
        <option value="ar">العربية</option>
      </select>
    </label>
  );
}

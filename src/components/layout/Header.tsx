"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import type { Locale } from "@/lib/i18n";

type StoredUser = {
  id: string;
  email: string;
  name?: string | null;
  role: "ADMIN" | "USER";
};

type HeaderMessages = {
  languageLabel: string;
  skipToContent: string;
  nav: {
    about: string;
    solutions: string;
    blog: string;
    sectors: string;
    contact: string;
    demo: string;
  };
  auth: {
    viewQuizzes: string;
    takeQuiz: string;
    login: string;
    logout: string;
    requestDemo: string;
  };
};

type HeaderProps = {
  locale: Locale;
  messages: HeaderMessages;
};

export function Header({ locale, messages }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [storedUser, setStoredUser] = useState<StoredUser | null>(null);

  const navLinks = [
    { href: "/about", label: messages.nav.about },
    { href: "/solutions", label: messages.nav.solutions },
    { href: "/blog", label: messages.nav.blog },
    { href: "/sectors", label: messages.nav.sectors },
    { href: "/contact", label: messages.nav.contact },
    { href: "/demo", label: messages.nav.demo },
  ];

  const loadStoredUser = () => {
    try {
      const raw = localStorage.getItem("ria_auth_user");
      if (!raw) {
        setStoredUser(null);
        return;
      }
      const parsed = JSON.parse(raw) as StoredUser;
      if (parsed?.role === "ADMIN" || parsed?.role === "USER") {
        setStoredUser(parsed);
      } else {
        setStoredUser(null);
      }
    } catch {
      setStoredUser(null);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    loadStoredUser();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "ria_auth_user") loadStoredUser();
    };

    const onAuthChanged = () => loadStoredUser();

    window.addEventListener("storage", onStorage);
    window.addEventListener("ria-auth-changed", onAuthChanged as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(
        "ria-auth-changed",
        onAuthChanged as EventListener
      );
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    loadStoredUser();
  }, [pathname]);

  const roleCta =
    storedUser?.role === "ADMIN"
      ? { href: "/admin/quizzes", label: messages.auth.viewQuizzes }
      : storedUser?.role === "USER"
        ? { href: "/quiz", label: messages.auth.takeQuiz }
        : null;

  const onLogout = () => {
    localStorage.removeItem("ria_auth_token");
    localStorage.removeItem("ria_auth_user");
    window.dispatchEvent(new Event("ria-auth-changed"));
    router.push("/");
    router.refresh();
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-background/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "border-b border-border"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-primary text-white px-4 py-2 rounded-lg"
      >
        {messages.skipToContent}
      </a>

      <nav
        className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="hover:opacity-80 transition"
        >
          <Image
            src="/logoh-vic.jpeg"
            alt="VIC Advanced Tech"
            width={120}
            height={40}
            sizes="(max-width: 768px) 100px, 120px"
            className="h-8 md:h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 font-sans">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`relative py-1 transition-colors duration-200 ${
                  pathname === href
                    ? "text-primary font-semibold"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                {label}
                {pathname === href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={messages.languageLabel} />
          {roleCta && (
            <Link href={roleCta.href}>
              <Button size="sm" variant="outline">
                {roleCta.label}
              </Button>
            </Link>
          )}
          {storedUser && (
            <Button size="sm" variant="ghost" onClick={onLogout}>
              {messages.auth.logout}
            </Button>
          )}
          {!storedUser && (
            <Link href="/login">
              <Button size="sm" variant="outline">
                {messages.auth.login}
              </Button>
            </Link>
          )}
          <Link href="/contact">
            <Button size="sm">{messages.auth.requestDemo}</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground hover:text-primary transition"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background animate-in slide-in-from-top duration-200">
          <ul className="flex flex-col px-4 py-4 gap-1 font-sans">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-4 py-3 rounded-lg transition-colors ${
                    pathname === href
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground/70 hover:bg-surface hover:text-primary"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              {roleCta ? (
                <Link href={roleCta.href}>
                  <Button fullWidth size="md" variant="outline">
                    {roleCta.label}
                  </Button>
                </Link>
              ) : (
                <Link href="/login">
                  <Button fullWidth size="md" variant="outline">
                    {messages.auth.login}
                  </Button>
                </Link>
              )}
            </li>
            {storedUser && (
              <li className="pt-2">
                <Button fullWidth size="md" variant="ghost" onClick={onLogout}>
                  {messages.auth.logout}
                </Button>
              </li>
            )}
            <li className="pt-2">
              <LanguageSwitcher locale={locale} label={messages.languageLabel} />
            </li>
            <li className="pt-2">
              <Link href="/contact">
                <Button fullWidth size="md">
                  {messages.auth.requestDemo}
                </Button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

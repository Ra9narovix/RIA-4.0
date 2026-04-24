"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/components/i18n/I18nProvider";

function makeLoginSchema(t: (en: string, fr: string, ar: string) => string) {
  return z.object({
    email: z
      .string()
      .email(
        t(
          "Please enter a valid email",
          "Veuillez saisir un email valide",
          "يرجى إدخال بريد إلكتروني صحيح"
        )
      ),
    password: z
      .string()
      .min(1, t("Password is required", "Mot de passe requis", "كلمة المرور مطلوبة")),
  });
}

type LoginFormData = z.infer<ReturnType<typeof makeLoginSchema>>;

function safeRedirectPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/";
  return raw;
}

export function LoginForm() {
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(makeLoginSchema(t)),
  });

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(
          json.error ||
            t("Login failed", "Échec de la connexion", "فشل تسجيل الدخول")
        );
      }

      localStorage.setItem("ria_auth_token", json.token);
      localStorage.setItem("ria_auth_user", JSON.stringify(json.user));
      window.dispatchEvent(new Event("ria-auth-changed"));
      const next = safeRedirectPath(searchParams.get("redirect"));
      router.push(next);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t("Something went wrong", "Une erreur est survenue", "حدث خطأ ما")
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <label
          htmlFor="login-email"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Email", "Email", "البريد الإلكتروني")}{" "}
          <span className="text-error">*</span>
        </label>
        <input
          id="login-email"
          type="email"
          placeholder="john@company.com"
          {...register("email")}
          className={`w-full px-4 py-3 rounded-xl border font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${
            errors.email ? "border-error" : "border-border"
          }`}
        />
        {errors.email && (
          <p className="text-error text-xs font-sans mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="login-password"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Password", "Mot de passe", "كلمة المرور")}{" "}
          <span className="text-error">*</span>
        </label>
        <input
          id="login-password"
          type="password"
          placeholder={t("Your password", "Votre mot de passe", "كلمة المرور")}
          {...register("password")}
          className={`w-full px-4 py-3 rounded-xl border font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${
            errors.password ? "border-error" : "border-border"
          }`}
        />
        {errors.password && (
          <p className="text-error text-xs font-sans mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {errorMessage && (
        <div className="rounded-xl border border-error/30 bg-error/10 px-4 py-3">
          <p className="font-sans text-sm text-error">{errorMessage}</p>
        </div>
      )}

      <Button type="submit" isLoading={isSubmitting} fullWidth size="lg">
        {t("Sign In", "Connexion", "تسجيل الدخول")}
      </Button>

      <p className="font-sans text-sm text-muted text-center">
        {t("Don't have an account?", "Pas de compte ?", "ليس لديك حساب؟")}{" "}
        <Link href="/signup" className="text-primary font-medium hover:underline">
          {t("Create one", "Créer un compte", "إنشاء حساب")}
        </Link>
      </p>
    </form>
  );
}

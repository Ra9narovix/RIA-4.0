"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/components/i18n/I18nProvider";

function makeSignupSchema(t: (en: string, fr: string, ar: string) => string) {
  return z
    .object({
      name: z
        .string()
        .min(2, t("Name must be at least 2 characters", "Le nom doit contenir au moins 2 caractères", "يجب أن يحتوي الاسم على حرفين على الأقل")),
      email: z
        .string()
        .email(t("Please enter a valid email", "Veuillez saisir un email valide", "يرجى إدخال بريد إلكتروني صحيح")),
      role: z.enum(["USER", "ADMIN"], {
        message: t("Please select a role", "Veuillez sélectionner un rôle", "يرجى اختيار الدور"),
      }),
      password: z
        .string()
        .min(8, t("Password must be at least 8 characters", "Le mot de passe doit contenir au moins 8 caractères", "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل")),
      confirmPassword: z
        .string()
        .min(8, t("Please confirm your password", "Veuillez confirmer votre mot de passe", "يرجى تأكيد كلمة المرور")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("Passwords do not match", "Les mots de passe ne correspondent pas", "كلمتا المرور غير متطابقتين"),
      path: ["confirmPassword"],
    });
}

type SignupFormData = z.infer<ReturnType<typeof makeSignupSchema>>;

export function SignupForm() {
  const router = useRouter();
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(makeSignupSchema(t)),
    defaultValues: { role: "USER" },
  });

  const onSubmit = async (data: SignupFormData) => {
    setErrorMessage(null);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          role: data.role,
          password: data.password,
        }),
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(
          json.error ||
            t("Signup failed", "Échec de l'inscription", "فشل إنشاء الحساب")
        );
      }

      localStorage.setItem("ria_auth_token", json.token);
      localStorage.setItem("ria_auth_user", JSON.stringify(json.user));
      window.dispatchEvent(new Event("ria-auth-changed"));
      router.push("/");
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
          htmlFor="signup-name"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Full Name", "Nom complet", "الاسم الكامل")}{" "}
          <span className="text-error">*</span>
        </label>
        <input
          id="signup-name"
          type="text"
          placeholder={t("John Doe", "Jean Dupont", "محمد أحمد")}
          {...register("name")}
          className={`w-full px-4 py-3 rounded-xl border font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${
            errors.name ? "border-error" : "border-border"
          }`}
        />
        {errors.name && (
          <p className="text-error text-xs font-sans mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="signup-email"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Email", "Email", "البريد الإلكتروني")}{" "}
          <span className="text-error">*</span>
        </label>
        <input
          id="signup-email"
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
          htmlFor="signup-role"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Role", "Rôle", "الدور")} <span className="text-error">*</span>
        </label>
        <select
          id="signup-role"
          {...register("role")}
          className={`w-full px-4 py-3 rounded-xl border font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white ${
            errors.role ? "border-error" : "border-border"
          }`}
        >
          <option value="USER">{t("User", "Utilisateur", "مستخدم")}</option>
          <option value="ADMIN">{t("Admin", "Admin", "مسؤول")}</option>
        </select>
        {errors.role && (
          <p className="text-error text-xs font-sans mt-1">{errors.role.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="signup-password"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Password", "Mot de passe", "كلمة المرور")}{" "}
          <span className="text-error">*</span>
        </label>
        <input
          id="signup-password"
          type="password"
          placeholder={t(
            "At least 8 characters",
            "Au moins 8 caractères",
            "8 أحرف على الأقل"
          )}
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

      <div>
        <label
          htmlFor="signup-confirm-password"
          className="block font-sans text-sm font-medium mb-1.5"
        >
          {t("Confirm Password", "Confirmer le mot de passe", "تأكيد كلمة المرور")}{" "}
          <span className="text-error">*</span>
        </label>
        <input
          id="signup-confirm-password"
          type="password"
          placeholder={t("Repeat your password", "Répétez le mot de passe", "أعد كتابة كلمة المرور")}
          {...register("confirmPassword")}
          className={`w-full px-4 py-3 rounded-xl border font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${
            errors.confirmPassword ? "border-error" : "border-border"
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-error text-xs font-sans mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {errorMessage && (
        <div className="rounded-xl border border-error/30 bg-error/10 px-4 py-3">
          <p className="font-sans text-sm text-error">{errorMessage}</p>
        </div>
      )}

      <Button type="submit" isLoading={isSubmitting} fullWidth size="lg">
        {t("Create Account", "Créer un compte", "إنشاء حساب")}
      </Button>

      <p className="font-sans text-sm text-muted text-center">
        {t("Already have an account?", "Vous avez déjà un compte ?", "لديك حساب بالفعل؟")}{" "}
        <Link href="/login" className="text-primary font-medium hover:underline">
          {t("Sign in", "Se connecter", "تسجيل الدخول")}
        </Link>
      </p>
    </form>
  );
}

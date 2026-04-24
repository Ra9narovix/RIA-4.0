"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle, Sparkles } from "@/components/ui/Icon";
import { useVisitor } from "@/lib/use-visitor";
import { useI18n } from "@/components/i18n/I18nProvider";

function makeDemoSchema(t: (en: string, fr: string, ar: string) => string) {
  return z.object({
    firstName: z
      .string()
      .min(
        2,
        t(
          "First name must be at least 2 characters",
          "Le prénom doit contenir au moins 2 caractères",
          "يجب أن يحتوي الاسم الأول على حرفين على الأقل"
        )
      ),
    lastName: z
      .string()
      .min(
        2,
        t(
          "Last name must be at least 2 characters",
          "Le nom doit contenir au moins 2 caractères",
          "يجب أن يحتوي اسم العائلة على حرفين على الأقل"
        )
      ),
    email: z
      .string()
      .email(
        t(
          "Please enter a valid email",
          "Veuillez saisir un email valide",
          "يرجى إدخال بريد إلكتروني صحيح"
        )
      ),
    company: z
      .string()
      .min(
        2,
        t(
          "Company name is required",
          "Le nom de l'entreprise est requis",
          "اسم الشركة مطلوب"
        )
      ),
    jobTitle: z
      .string()
      .min(
        2,
        t("Job title is required", "Le poste est requis", "المسمى الوظيفي مطلوب")
      ),
    phone: z.string().optional(),
    companySize: z.enum(["1-50", "51-200", "201-1000", "1001+"], {
      message: t(
        "Please select company size",
        "Veuillez sélectionner la taille de l'entreprise",
        "يرجى اختيار حجم الشركة"
      ),
    }),
    products: z
      .array(z.string())
      .min(
        1,
        t(
          "Select at least one product",
          "Sélectionnez au moins un produit",
          "اختر منتجًا واحدًا على الأقل"
        )
      ),
    message: z.string().optional(),
  });
}

type DemoFormData = z.infer<ReturnType<typeof makeDemoSchema>>;

export function DemoRequestForm() {
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  const [submitted, setSubmitted] = useState(false);
  const [prefilled, setPrefilled] = useState(false);
  const { profile, isLoading } = useVisitor();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<DemoFormData>({
    resolver: zodResolver(makeDemoSchema(t)),
    defaultValues: {
      products: [],
    },
  });

  // Pre-fill form with known visitor data
  useEffect(() => {
    if (!isLoading && profile) {
      let didPrefill = false;
      if (profile.name) {
        const [first, ...rest] = profile.name.split(" ");
        if (first) { setValue("firstName", first); didPrefill = true; }
        if (rest.length) { setValue("lastName", rest.join(" ")); didPrefill = true; }
      }
      if (profile.email) { setValue("email", profile.email); didPrefill = true; }
      if (profile.company) { setValue("company", profile.company); didPrefill = true; }
      if (profile.phone) { setValue("phone", profile.phone); didPrefill = true; }
      if (profile.jobTitle) { setValue("jobTitle", profile.jobTitle); didPrefill = true; }
      if (profile.companySize) {
        const size = profile.companySize as DemoFormData["companySize"];
        setValue("companySize", size);
        didPrefill = true;
      }
      setPrefilled(didPrefill);
    }
  }, [isLoading, profile, setValue]);

  const onSubmit = async (data: DemoFormData) => {
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok)
        throw new Error(
          t(
            "Failed to submit demo request",
            "Échec de l'envoi de la demande de démo",
            "فشل إرسال طلب العرض التوضيحي"
          )
        );

      setSubmitted(true);
      reset();
    } catch (error) {
      console.error("Demo form error:", error);
      alert(
        t(
          "Something went wrong. Please try again.",
          "Une erreur est survenue. Veuillez réessayer.",
          "حدث خطأ ما. يرجى المحاولة مرة أخرى."
        )
      );
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4">
        <CheckCircle className="w-16 h-16 text-success mx-auto" />
        <h3 className="font-heading text-2xl font-bold">
          {t("Demo Requested!", "Démo demandée !", "تم طلب العرض التوضيحي!")}
        </h3>
        <p className="font-sans text-muted max-w-sm mx-auto">
          {t(
            "Our team will contact you within 24 hours to schedule your personalized demo.",
            "Notre équipe vous contactera sous 24 heures pour planifier votre démo.",
            "سيتواصل فريقنا معك خلال 24 ساعة لجدولة العرض التوضيحي."
          )}
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-primary font-medium text-sm hover:underline font-sans mt-4 cursor-pointer"
        >
          {t(
            "Submit another request",
            "Envoyer une autre demande",
            "إرسال طلب آخر"
          )}
        </button>
      </div>
    );
  }

  const inputClasses = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-xl border font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${
      hasError ? "border-error" : "border-border"
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {prefilled && (
        <div className="flex items-center gap-2 p-3 bg-primary/5 border border-primary/20 rounded-xl text-sm font-sans text-primary">
          <Sparkles className="w-4 h-4 shrink-0" />
          {t(
            "Welcome back! We've pre-filled your details.",
            "Bon retour ! Nous avons pré-rempli vos informations.",
            "مرحبًا بعودتك! لقد قمنا بملء بياناتك تلقائيًا."
          )}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="firstName" className="block font-sans text-sm font-medium mb-1.5">
            {t("First Name", "Prénom", "الاسم الأول")}{" "}
            <span className="text-error">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            placeholder={t("John", "Jean", "محمد")}
            {...register("firstName")}
            className={inputClasses(!!errors.firstName)}
          />
          {errors.firstName && (
            <p className="text-error text-xs font-sans mt-1">{errors.firstName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="lastName" className="block font-sans text-sm font-medium mb-1.5">
            {t("Last Name", "Nom", "اسم العائلة")}{" "}
            <span className="text-error">*</span>
          </label>
          <input
            id="lastName"
            type="text"
            placeholder={t("Doe", "Dupont", "أحمد")}
            {...register("lastName")}
            className={inputClasses(!!errors.lastName)}
          />
          {errors.lastName && (
            <p className="text-error text-xs font-sans mt-1">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="demo-email" className="block font-sans text-sm font-medium mb-1.5">
            {t("Work Email", "Email professionnel", "البريد المهني")}{" "}
            <span className="text-error">*</span>
          </label>
          <input
            id="demo-email"
            type="email"
            placeholder="john@company.com"
            {...register("email")}
            className={inputClasses(!!errors.email)}
          />
          {errors.email && (
            <p className="text-error text-xs font-sans mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="demo-phone" className="block font-sans text-sm font-medium mb-1.5">
            {t("Phone", "Téléphone", "الهاتف")}
          </label>
          <input
            id="demo-phone"
            type="tel"
            placeholder="+212 6 00 00 00 00"
            {...register("phone")}
            className={`${inputClasses(false)}`}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="company" className="block font-sans text-sm font-medium mb-1.5">
            {t("Company", "Entreprise", "الشركة")}{" "}
            <span className="text-error">*</span>
          </label>
          <input
            id="company"
            type="text"
            placeholder={t("Acme Inc.", "Entreprise", "شركة")}
            {...register("company")}
            className={inputClasses(!!errors.company)}
          />
          {errors.company && (
            <p className="text-error text-xs font-sans mt-1">{errors.company.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="jobTitle" className="block font-sans text-sm font-medium mb-1.5">
            {t("Job Title", "Poste", "المسمى الوظيفي")}{" "}
            <span className="text-error">*</span>
          </label>
          <input
            id="jobTitle"
            type="text"
            placeholder={t("Plant Manager", "Directeur d'usine", "مدير المصنع")}
            {...register("jobTitle")}
            className={inputClasses(!!errors.jobTitle)}
          />
          {errors.jobTitle && (
            <p className="text-error text-xs font-sans mt-1">{errors.jobTitle.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="companySize" className="block font-sans text-sm font-medium mb-1.5">
          {t("Company Size", "Taille de l'entreprise", "حجم الشركة")}{" "}
          <span className="text-error">*</span>
        </label>
        <select
          id="companySize"
          {...register("companySize")}
          className={`${inputClasses(!!errors.companySize)} bg-white`}
        >
          <option value="">
            {t("Select size...", "Choisir une taille...", "اختر الحجم...")}
          </option>
          <option value="1-50">
            {t("1 - 50 employees", "1 - 50 employés", "1 - 50 موظفًا")}
          </option>
          <option value="51-200">
            {t("51 - 200 employees", "51 - 200 employés", "51 - 200 موظفًا")}
          </option>
          <option value="201-1000">
            {t("201 - 1,000 employees", "201 - 1 000 employés", "201 - 1000 موظف")}
          </option>
          <option value="1001+">
            {t("1,001+ employees", "1001+ employés", "1001+ موظف")}
          </option>
        </select>
        {errors.companySize && (
          <p className="text-error text-xs font-sans mt-1">{errors.companySize.message}</p>
        )}
      </div>

      <div>
        <p className="block font-sans text-sm font-medium mb-2">
          {t("Products of Interest", "Produits concernés", "المنتجات المطلوبة")}{" "}
          <span className="text-error">*</span>
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { value: "ria-repository", label: "RIA 4.0 Repository" },
            { value: "ria-tim", label: "RIA 4.0 TIM" },
            { value: "ria-scan", label: "RIA 4.0 Scan" },
          ].map((product) => (
            <label
              key={product.value}
              className="flex items-center gap-2 p-3 rounded-xl border border-border hover:border-primary/30 transition-colors cursor-pointer font-sans text-sm"
            >
              <input
                type="checkbox"
                value={product.value}
                {...register("products")}
                className="accent-primary"
              />
              {product.label}
            </label>
          ))}
        </div>
        {errors.products && (
          <p className="text-error text-xs font-sans mt-1">{errors.products.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="demo-message" className="block font-sans text-sm font-medium mb-1.5">
          Additional Information
        </label>
        <textarea
          id="demo-message"
          rows={3}
          placeholder="Tell us about your current challenges or goals..."
          {...register("message")}
          className={`${inputClasses(false)} resize-none`}
        />
      </div>

      <Button type="submit" isLoading={isSubmitting} fullWidth size="lg">
        <Send className="w-4 h-4" />
        {t("Request a Demo", "Demander une démo", "اطلب عرضًا توضيحيًا")}
      </Button>
    </form>
  );
}

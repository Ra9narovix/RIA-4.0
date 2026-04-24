"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle, Sparkles } from "@/components/ui/Icon";
import { useVisitor } from "@/lib/use-visitor";
import { useI18n } from "@/components/i18n/I18nProvider";

function makeContactSchema(t: (en: string, fr: string, ar: string) => string) {
  return z.object({
    name: z.string().min(2, t("Name must be at least 2 characters", "Le nom doit contenir au moins 2 caractères", "يجب أن يحتوي الاسم على حرفين على الأقل")),
    email: z.string().email(t("Please enter a valid email", "Veuillez saisir un email valide", "يرجى إدخال بريد إلكتروني صحيح")),
    company: z.string().optional(),
    phone: z.string().optional(),
    subject: z.enum(["general", "demo", "support", "partnership"], {
      message: t("Please select a subject", "Veuillez sélectionner un sujet", "يرجى اختيار موضوع"),
    }),
    message: z.string().min(10, t("Message must be at least 10 characters", "Le message doit contenir au moins 10 caractères", "يجب أن تحتوي الرسالة على 10 أحرف على الأقل")),
  });
}

type ContactFormData = z.infer<ReturnType<typeof makeContactSchema>>;

export function ContactForm() {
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
  } = useForm<ContactFormData>({
    resolver: zodResolver(makeContactSchema(t)),
    defaultValues: {
      subject: undefined,
    },
  });

  // Pre-fill form with known visitor data
  useEffect(() => {
    if (!isLoading && profile) {
      if (profile.name) setValue("name", profile.name);
      if (profile.email) setValue("email", profile.email);
      if (profile.company) setValue("company", profile.company);
      if (profile.phone) setValue("phone", profile.phone);
      setPrefilled(true);
    }
  }, [isLoading, profile, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error(t("Failed to send message", "Échec de l'envoi du message", "فشل إرسال الرسالة"));

      setSubmitted(true);
      reset();
    } catch (error) {
      console.error("Contact form error:", error);
      alert(t("Something went wrong. Please try again.", "Une erreur est survenue. Veuillez réessayer.", "حدث خطأ ما. يرجى المحاولة مرة أخرى."));
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4">
        <CheckCircle className="w-16 h-16 text-success mx-auto" />
        <h3 className="font-heading text-2xl font-bold">
          {t("Message Sent!", "Message envoyé !", "تم إرسال الرسالة!")}
        </h3>
        <p className="font-sans text-muted max-w-sm mx-auto">
          {t(
            "Thank you for reaching out. Our team will get back to you within 24 hours.",
            "Merci de nous avoir contactés. Notre équipe vous répondra sous 24 heures.",
            "شكرًا لتواصلك معنا. سيقوم فريقنا بالرد عليك خلال 24 ساعة."
          )}
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-primary font-medium text-sm hover:underline font-sans mt-4 cursor-pointer"
        >
          {t("Send another message", "Envoyer un autre message", "إرسال رسالة أخرى")}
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
          <label htmlFor="name" className="block font-sans text-sm font-medium mb-1.5">
            {t("Full Name", "Nom complet", "الاسم الكامل")} <span className="text-error">*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder={t("John Doe", "Jean Dupont", "محمد أحمد")}
            {...register("name")}
            className={inputClasses(!!errors.name)}
          />
          {errors.name && (
            <p className="text-error text-xs font-sans mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block font-sans text-sm font-medium mb-1.5">
            {t("Email", "Email", "البريد الإلكتروني")} <span className="text-error">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="john@company.com"
            {...register("email")}
            className={inputClasses(!!errors.email)}
          />
          {errors.email && (
            <p className="text-error text-xs font-sans mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="company" className="block font-sans text-sm font-medium mb-1.5">
            {t("Company", "Entreprise", "الشركة")}
          </label>
          <input
            id="company"
            type="text"
            placeholder={t("Your company", "Votre entreprise", "اسم الشركة")}
            {...register("company")}
            className={inputClasses(false)}
          />
        </div>

        <div>
          <label htmlFor="phone" className="block font-sans text-sm font-medium mb-1.5">
            {t("Phone", "Téléphone", "الهاتف")}
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+212 6 00 00 00 00"
            {...register("phone")}
            className={inputClasses(false)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block font-sans text-sm font-medium mb-1.5">
          {t("Subject", "Sujet", "الموضوع")} <span className="text-error">*</span>
        </label>
        <select
          id="subject"
          {...register("subject")}
          className={`${inputClasses(!!errors.subject)} bg-white`}
        >
          <option value="">
            {t("Select a topic...", "Sélectionnez un sujet...", "اختر موضوعًا...")}
          </option>
          <option value="general">{t("General Inquiry", "Demande générale", "استفسار عام")}</option>
          <option value="demo">{t("Request a Demo", "Demander une démo", "طلب عرض توضيحي")}</option>
          <option value="support">{t("Technical Support", "Support technique", "دعم تقني")}</option>
          <option value="partnership">{t("Partnership Opportunity", "Partenariat", "فرصة شراكة")}</option>
        </select>
        {errors.subject && (
          <p className="text-error text-xs font-sans mt-1">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block font-sans text-sm font-medium mb-1.5">
          {t("Message", "Message", "الرسالة")} <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder={t(
            "Tell us about your project or question...",
            "Parlez-nous de votre projet ou question...",
            "أخبرنا عن مشروعك أو سؤالك..."
          )}
          {...register("message")}
          className={`${inputClasses(!!errors.message)} resize-none`}
        />
        {errors.message && (
          <p className="text-error text-xs font-sans mt-1">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" isLoading={isSubmitting} fullWidth size="lg">
        <Send className="w-4 h-4" />
        {t("Send Message", "Envoyer", "إرسال")}
      </Button>
    </form>
  );
}

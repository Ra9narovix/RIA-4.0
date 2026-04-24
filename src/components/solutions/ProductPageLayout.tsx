"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/SectionWrapper";
import * as Icons from "lucide-react";
import { CheckCircle, ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";

type IconName = keyof typeof Icons;

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = Icons[name as IconName] as React.ComponentType<{ className?: string }>;
  if (!Icon) return null;
  return <Icon className={className} />;
}

type Feature = {
  icon: string;
  title: string;
  description: string;
};

type ProductPageLayoutProps = {
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  features: Feature[];
  benefits: string[];
  screenshots: string[];
};

function ScreenshotCarousel({ screenshots }: { screenshots: string[] }) {
  const [current, setCurrent] = useState(0);
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;

  return (
    <div className="relative">
      <div className="aspect-video bg-gradient-to-br from-surface-alt to-surface rounded-2xl border border-border flex items-center justify-center overflow-hidden">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
            <Play className="w-8 h-8 text-primary" />
          </div>
          <p className="font-sans text-muted text-sm">
            {screenshots[current]}
          </p>
          <p className="font-sans text-muted text-xs">
            {t(
              "Video / screenshot placeholder",
              "Aperçu vidéo / capture d’écran",
              "عنصر نائب للفيديو / لقطة الشاشة"
            )}
          </p>
        </div>
      </div>

      {/* Navigation */}
      {screenshots.length > 1 && (
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            onClick={() =>
              setCurrent((prev) =>
                prev === 0 ? screenshots.length - 1 : prev - 1
              )
            }
            className="p-2 rounded-full bg-surface hover:bg-primary/10 transition cursor-pointer"
            aria-label={t("Previous screenshot", "Capture précédente", "لقطة سابقة")}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {screenshots.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition cursor-pointer ${
                  i === current ? "bg-primary" : "bg-border"
                }`}
                aria-label={t(
                  `Go to slide ${i + 1}`,
                  `Aller à la diapositive ${i + 1}`,
                  `الانتقال إلى الشريحة ${i + 1}`
                )}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setCurrent((prev) =>
                prev === screenshots.length - 1 ? 0 : prev + 1
              )
            }
            className="p-2 rounded-full bg-surface hover:bg-primary/10 transition cursor-pointer"
            aria-label={t("Next screenshot", "Capture suivante", "لقطة تالية")}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ProductPageLayout({
  name,
  tagline,
  description,
  icon,
  color,
  bgColor,
  features,
  benefits,
  screenshots,
}: ProductPageLayoutProps) {
  const { locale } = useI18n();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-secondary to-secondary-light text-white py-20 md:py-28">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6">
          <div className="text-center">
            <div
              className={`inline-flex items-center gap-2 ${bgColor} ${color} px-4 py-2 rounded-full text-sm font-medium font-sans mb-6`}
            >
              <DynamicIcon name={icon} className="w-5 h-5" />
              {tagline}
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {name}
            </h1>

            <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto mb-8">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" variant="accent">
                  {t("Request a Demo", "Demander une démo", "اطلب عرضًا توضيحيًا")}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/solutions">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                >
                  {t("View All Solutions", "Voir toutes les solutions", "عرض جميع الحلول")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Video / Screenshots Carousel */}
      <SectionWrapper className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl font-bold mb-4">
            {t("See It In Action", "Voir en action", "شاهده قيد العمل")}
          </h2>
          <p className="font-sans text-muted max-w-xl mx-auto">
            {t(
              `Explore the interface and discover how ${name} streamlines your industrial operations.`,
              `Explorez l'interface et découvrez comment ${name} simplifie vos opérations industrielles.`,
              `استكشف الواجهة واكتشف كيف يساعد ${name} في تبسيط عملياتك الصناعية.`
            )}
          </p>
        </div>
        <ScreenshotCarousel screenshots={screenshots} />
      </SectionWrapper>

      {/* Features */}
      <section className="bg-surface py-20">
        <SectionWrapper className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span
              className={`inline-block px-3 py-1 ${bgColor} ${color} rounded-full text-sm font-medium font-sans mb-4`}
            >
              {t("Key Features", "Fonctionnalités clés", "الميزات الرئيسية")}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              {t("Everything You Need", "Tout ce dont vous avez besoin", "كل ما تحتاجه")}
            </h2>
            <p className="font-sans text-muted max-w-xl mx-auto">
              {t(
                "Powerful capabilities designed for real-world industrial environments.",
                "Des capacités puissantes conçues pour des environnements industriels réels.",
                "قدرات قوية مصممة لبيئات صناعية واقعية."
              )}
            </p>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
                <StaggerItem key={feature.title}>
                  <Card variant="outlined" className="h-full p-6">
                    <div className={`${bgColor} ${color} p-3 rounded-xl inline-block mb-4`}>
                      <DynamicIcon name={feature.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-sans text-muted text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                </StaggerItem>
              ))}
          </StaggerContainer>
        </SectionWrapper>
      </section>

      {/* Benefits */}
      <SectionWrapper className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span
              className={`inline-block px-3 py-1 ${bgColor} ${color} rounded-full text-sm font-medium font-sans mb-4`}
            >
              {t("Benefits", "Avantages", "الفوائد")}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              {t(
                `Why Choose ${name}?`,
                `Pourquoi choisir ${name} ?`,
                `لماذا تختار ${name}؟`
              )}
            </h2>
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 font-sans"
                >
                  <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="aspect-square bg-gradient-to-br from-surface-alt to-surface rounded-2xl border border-border flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className={`${bgColor} ${color} p-6 rounded-2xl inline-block`}>
                <DynamicIcon name={icon} className="w-16 h-16" />
              </div>
              <p className="font-sans text-muted text-sm">
                {t("Illustration placeholder", "Illustration (placeholder)", "عنصر نائب للرسم")}
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-primary-dark py-20">
        <SectionWrapper className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            {t(
              `Ready to Get Started with ${name}?`,
              `Prêt à démarrer avec ${name} ?`,
              `هل أنت مستعد للبدء مع ${name}؟`
            )}
          </h2>
          <p className="font-sans text-white/80 mb-8 max-w-xl mx-auto">
            {t(
              "Schedule a personalized demo and see how it can transform your operations.",
              "Planifiez une démo personnalisée et découvrez comment transformer vos opérations.",
              "احجز عرضًا توضيحيًا مخصصًا واكتشف كيف يمكنه تحسين عملياتك."
            )}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="accent">
                {t("Request a Demo", "Demander une démo", "اطلب عرضًا توضيحيًا")}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                {t("Contact Sales", "Contacter les ventes", "تواصل مع المبيعات")}
              </Button>
            </Link>
          </div>
        </SectionWrapper>
      </section>
    </main>
  );
}

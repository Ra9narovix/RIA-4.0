import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/SectionWrapper";
import { CheckCircle, Clock, Users, Monitor } from "@/components/ui/Icon";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("demo", locale);
}

const benefits = [
  {
    icon: Monitor,
    title: "Live Platform Walkthrough",
    description: "See the actual platform with real data and use cases.",
  },
  {
    icon: Users,
    title: "Personalized to Your Industry",
    description: "Tailored demonstration focused on your specific sector.",
  },
  {
    icon: Clock,
    title: "30-Minute Session",
    description: "Concise and focused — we respect your time.",
  },
  {
    icon: CheckCircle,
    title: "No Commitment",
    description: "Explore freely with zero obligation or pressure.",
  },
];

export default async function DemoPage() {
  const locale = await getServerLocale();
  const tr = (en: string, fr: string, ar: string) =>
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
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm font-sans mb-6">
            {tr("Free Demo", "Démo gratuite", "عرض توضيحي مجاني")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {tr("See RIA 4.0", "Découvrez RIA 4.0", "شاهد RIA 4.0")}
            <br />
            <span className="text-accent">{tr("In Action", "En action", "قيد العمل")}</span>
          </h1>
          <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto">
            Schedule a personalized demo and discover how our platform can
            transform your industrial operations.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <SectionWrapper className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <Card variant="elevated" className="text-center p-5">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                  <p className="font-heading font-semibold text-sm">
                    {item.title}
                  </p>
                  <p className="font-sans text-muted text-xs mt-1">
                    {item.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </SectionWrapper>

      {/* Form Section */}
      <SectionWrapper className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl font-bold mb-4">
            {tr(
              "Request Your Free Demo",
              "Demandez votre démo gratuite",
              "اطلب عرضك التوضيحي المجاني"
            )}
          </h2>
          <p className="font-sans text-muted max-w-xl mx-auto">
            Fill out the form below and our team will reach out within 24 hours
            to schedule your demo.
          </p>
        </div>

        <Card variant="outlined" className="p-6 md:p-10">
          <DemoRequestForm />
        </Card>
      </SectionWrapper>
    </main>
  );
}

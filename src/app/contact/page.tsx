import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/SectionWrapper";
import { Mail, Phone, MapPin, Clock } from "@/components/ui/Icon";
import { ContactForm } from "@/components/forms/ContactForm";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("contact", locale);
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@ria40.com",
    href: "mailto:contact@ria40.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+212 5 00 00 00 00",
    href: "tel:+212500000000",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "Casablanca, Morocco",
    href: null,
  },
  {
    icon: Clock,
    title: "Hours",
    value: "Mon – Fri, 9:00 – 18:00",
    href: null,
  },
];

export default async function ContactPage() {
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
            {tr("Get in Touch", "Contactez-nous", "تواصل معنا")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {tr("Let's Start a", "Commençons une", "لنبدأ")}
            <br />
            <span className="text-accent">
              {tr("Conversation", "Conversation", "محادثة")}
            </span>
          </h1>
          <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto">
            {tr(
              "Have a question about our platform? Want to see a demo? Our team is ready to help you get started.",
              "Vous avez une question sur notre plateforme ? Vous voulez une démo ? Notre équipe est prête à vous accompagner.",
              "هل لديك سؤال حول منصتنا؟ هل تريد عرضًا توضيحيًا؟ فريقنا جاهز لمساعدتك."
            )}
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <SectionWrapper className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((item) => {
            const Icon = item.icon;
            const content = (
              <Card variant="elevated" className="text-center p-5">
                <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                <p className="font-heading font-semibold text-sm">
                  {item.title}
                </p>
                <p className="font-sans text-muted text-sm mt-1">
                  {item.value}
                </p>
              </Card>
            );

            return (
              <StaggerItem key={item.title}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="block hover:scale-105 transition-transform"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </SectionWrapper>

      {/* Form Section */}
      <SectionWrapper className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Left side - context */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium font-sans mb-4">
                {tr("Contact Form", "Formulaire de contact", "نموذج التواصل")}
              </span>
              <h2 className="font-heading text-3xl font-bold mb-4">
                {tr("Send Us a Message", "Envoyez-nous un message", "أرسل لنا رسالة")}
              </h2>
              <p className="font-sans text-muted leading-relaxed">
                Fill out the form and our team will get back to you within 24
                hours. For urgent inquiries, please call us directly.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <p className="font-sans text-sm text-muted">
                  Average response time: under 4 hours
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <p className="font-sans text-sm text-muted">
                  Free consultation and demo
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <p className="font-sans text-sm text-muted">
                  No commitment required
                </p>
              </div>
            </div>
          </div>

          {/* Right side - form */}
          <div className="md:col-span-3">
            <Card variant="outlined" className="p-6 md:p-8">
              <ContactForm />
            </Card>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}

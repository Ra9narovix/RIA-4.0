import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/SectionWrapper";
import {
  Database,
  Monitor,
  Scan,
  CheckCircle,
  ArrowRight,
  Layers,
  Shield,
  Zap,
  Globe,
  TrendingUp,
} from "@/components/ui/Icon";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("solutions", locale);
}

const products = [
  {
    name: "RIA 4.0 Repository",
    tagline: "Your Industrial Data, Unified",
    description:
      "A centralized data repository that connects all your industrial assets, processes, and documentation in one intelligent platform. Eliminate silos and make data-driven decisions faster.",
    icon: Database,
    href: "/solutions/ria-repository",
    color: "text-primary",
    bgColor: "bg-primary/10",
    features: [
      "Centralized asset documentation",
      "Automated data ingestion from any source",
      "Role-based access control",
      "Real-time synchronization",
      "Advanced search and filtering",
      "Version control and audit trails",
    ],
  },
  {
    name: "RIA-4.0 TIM",
    tagline: "Total Industrial Monitoring",
    description:
      "Real-time visibility into your entire operation with predictive analytics, smart alerts, and customizable dashboards. Know what's happening before problems occur.",
    icon: Monitor,
    href: "/solutions/ria-tim",
    color: "text-accent",
    bgColor: "bg-accent/10",
    features: [
      "Real-time KPI dashboards",
      "Predictive maintenance alerts",
      "IoT sensor integration",
      "Custom alert thresholds",
      "Historical trend analysis",
      "Mobile monitoring app",
    ],
  },
  {
    name: "RIA 4.0 Scan",
    tagline: "Smart Industrial Scanning",
    description:
      "Advanced scanning solution for quality control, asset inspection, and automated compliance verification. Reduce manual checks by 60% with AI-powered analysis.",
    icon: Scan,
    href: "/solutions/ria-scan",
    color: "text-success",
    bgColor: "bg-success/10",
    features: [
      "AI-powered quality inspection",
      "Barcode and QR scanning",
      "Compliance verification",
      "Defect detection and classification",
      "Digital twin integration",
      "Automated reporting",
    ],
  },
];

const platformFeatures = [
  {
    icon: Layers,
    title: "Unified Platform",
    description: "All three tools work together seamlessly on one integrated platform.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "ISO 27001 compliant with end-to-end encryption and SSO support.",
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description: "Go live in weeks, not months. Our team handles setup and training.",
  },
  {
    icon: Globe,
    title: "Multi-site Support",
    description: "Manage multiple factories and locations from a single dashboard.",
  },
  {
    icon: TrendingUp,
    title: "Proven ROI",
    description: "Average 3x productivity gain within the first year of adoption.",
  },
  {
    icon: Database,
    title: "Open APIs",
    description: "Connect with your existing ERP, MES, and SCADA systems effortlessly.",
  },
];

export default async function SolutionsPage() {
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
            {tr("Our Solutions", "Nos solutions", "حلولنا")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {tr("One Platform,", "Une plateforme,", "منصة واحدة،")}
            <br />
            <span className="text-accent">{tr("Three Powerful Tools", "Trois outils puissants", "ثلاث أدوات قوية")}</span>
          </h1>
          <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto">
            Everything you need to digitize, monitor, and optimize your
            industrial operations — all in one place.
          </p>
        </div>
      </section>

      {/* Products */}
      {products.map((product, index) => {
        const Icon = product.icon;
        const isReversed = index % 2 !== 0;

        return (
          <SectionWrapper
            key={product.name}
            className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-surface"}`}
          >
            <div
              className={`max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center ${
                isReversed ? "md:direction-rtl" : ""
              }`}
            >
              {/* Content side */}
              <div className={isReversed ? "md:order-2" : ""}>
                <div
                  className={`inline-flex items-center gap-2 ${product.bgColor} ${product.color} px-3 py-1.5 rounded-full text-sm font-medium font-sans mb-4`}
                >
                  <Icon className="w-4 h-4" />
                  {product.tagline}
                </div>

                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  {product.name}
                </h2>

                <p className="font-sans text-muted leading-relaxed mb-8">
                  {product.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 font-sans text-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-success shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href={product.href}>
                  <Button>
                    {tr("Learn More", "En savoir plus", "المزيد")}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              {/* Visual placeholder */}
              <div className={isReversed ? "md:order-1" : ""}>
                <div className="aspect-[4/3] bg-gradient-to-br from-surface-alt to-surface rounded-2xl border border-border flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div
                      className={`${product.bgColor} ${product.color} p-6 rounded-2xl inline-block`}
                    >
                      <Icon className="w-16 h-16" />
                    </div>
                    <p className="font-sans text-muted text-sm">
                      {tr("Product screenshot placeholder", "Aperçu produit", "صورة توضيحية للمنتج")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SectionWrapper>
        );
      })}

      {/* Platform Features */}
      <section className="bg-secondary text-white py-20">
        <SectionWrapper className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="font-sans text-white/60 max-w-xl mx-auto">
              Built for the demands of modern industry with security, speed, and
              scalability at every layer.
            </p>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {platformFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title}>
                  <div className="flex gap-4">
                    <div className="shrink-0 p-2 bg-white/10 rounded-lg">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-1">
                        {feature.title}
                      </h3>
                      <p className="font-sans text-white/60 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </SectionWrapper>
      </section>

      {/* CTA */}
      <SectionWrapper className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
          See It In Action
        </h2>
        <p className="font-sans text-muted mb-8 max-w-xl mx-auto">
          Schedule a personalized demo to see how RIA 4.0 can transform your
          operations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/contact">
            <Button size="lg" variant="accent">
              Request a Demo
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline">
              Contact Sales
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </main>
  );
}

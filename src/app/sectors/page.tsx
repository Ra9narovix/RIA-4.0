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
  Factory,
  BatteryCharging,
  Truck,
  Heart,
  Car,
  Wheat,
  CheckCircle,
  ArrowRight,
} from "@/components/ui/Icon";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("sectors", locale);
}

const sectors = [
  {
    name: "Manufacturing",
    icon: Factory,
    color: "text-primary",
    bgColor: "bg-primary/10",
    description:
      "Digitize your production lines with smart monitoring, quality control, and real-time OEE tracking. Reduce waste and boost throughput.",
    stats: { label: "Avg. downtime reduction", value: "40%" },
    useCases: [
      "Production line monitoring",
      "Quality control automation",
      "Predictive maintenance",
      "Digital work instructions",
    ],
  },
  {
    name: "Energy",
    icon: BatteryCharging,
    color: "text-accent",
    bgColor: "bg-accent/10",
    description:
      "Monitor power generation assets in real-time, predict equipment failures, and optimize energy distribution across your grid.",
    stats: { label: "Avg. efficiency gain", value: "25%" },
    useCases: [
      "Grid monitoring and analytics",
      "Turbine health prediction",
      "Energy consumption optimization",
      "Regulatory compliance tracking",
    ],
  },
  {
    name: "Logistics",
    icon: Truck,
    color: "text-info",
    bgColor: "bg-info/10",
    description:
      "Gain end-to-end visibility across your supply chain. Track shipments, optimize routes, and automate warehouse operations.",
    stats: { label: "Avg. delivery improvement", value: "30%" },
    useCases: [
      "Fleet tracking and management",
      "Warehouse automation",
      "Supply chain visibility",
      "Route optimization",
    ],
  },
  {
    name: "Healthcare",
    icon: Heart,
    color: "text-error",
    bgColor: "bg-error/10",
    description:
      "Ensure medical equipment uptime, automate compliance documentation, and monitor critical environments with precision.",
    stats: { label: "Equipment uptime", value: "99.5%" },
    useCases: [
      "Medical device monitoring",
      "Sterilization tracking",
      "Environmental monitoring",
      "Compliance automation",
    ],
  },
  {
    name: "Automotive",
    icon: Car,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    description:
      "Automate assembly line quality checks, track component traceability, and reduce defects with AI-powered visual inspection.",
    stats: { label: "Defect detection rate", value: "99.2%" },
    useCases: [
      "Assembly line digitization",
      "Visual defect detection",
      "Component traceability",
      "Supplier quality management",
    ],
  },
  {
    name: "Agro-industry",
    icon: Wheat,
    color: "text-success",
    bgColor: "bg-success/10",
    description:
      "Bring precision to agricultural processing with automated quality grading, traceability, and environmental monitoring.",
    stats: { label: "Quality consistency", value: "95%" },
    useCases: [
      "Processing line monitoring",
      "Quality grading automation",
      "Cold chain tracking",
      "Harvest-to-shelf traceability",
    ],
  },
];

export default async function SectorsPage() {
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
            {tr("Industries We Serve", "Secteurs servis", "القطاعات التي نخدمها")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {tr("Industry 4.0 Solutions", "Solutions Industrie 4.0", "حلول الصناعة 4.0")}
            <br />
            <span className="text-accent">{tr("For Every Sector", "Pour chaque secteur", "لكل قطاع")}</span>
          </h1>
          <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto">
            Our platform adapts to the unique challenges of your industry,
            delivering tailored tools that drive real results.
          </p>
        </div>
      </section>

      {/* Sector Cards */}
      <SectionWrapper className="max-w-6xl mx-auto px-6 py-20">
        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {sectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <StaggerItem key={sector.name}>
                <Card
                  variant="outlined"
                  className="h-full p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`${sector.bgColor} ${sector.color} p-3 rounded-xl shrink-0`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-bold">
                        {sector.name}
                      </h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-heading text-lg font-bold text-primary">
                          {sector.stats.value}
                        </span>
                        <span className="font-sans text-muted text-xs">
                          {sector.stats.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="font-sans text-muted text-sm leading-relaxed mb-5">
                    {sector.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {sector.useCases.map((useCase) => (
                      <li
                        key={useCase}
                        className="flex items-center gap-2 font-sans text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-success shrink-0" />
                        {useCase}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all"
                  >
                    {tr("Learn more", "En savoir plus", "المزيد")}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </SectionWrapper>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-primary-dark py-20">
        <SectionWrapper className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            {tr("Don't See Your Sector?", "Votre secteur n'est pas listé ?", "قطاعك غير موجود؟")}
          </h2>
          <p className="font-sans text-white/80 mb-8 max-w-xl mx-auto">
            Our platform is highly customizable. Talk to our team about how we
            can tailor RIA 4.0 for your specific industry.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="accent">
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </SectionWrapper>
      </section>
    </main>
  );
}

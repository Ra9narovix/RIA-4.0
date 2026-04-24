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
  Rocket,
  Shield,
  Zap,
  Target,
  Users,
  Award,
  Calendar,
  Globe,
  ArrowRight,
} from "@/components/ui/Icon";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("about", locale);
}

const timeline = [
  {
    year: "2019",
    title: "Founded",
    description:
      "RIA 4.0 was born from a vision to bridge the gap between traditional industry and digital transformation.",
  },
  {
    year: "2020",
    title: "First Product Launch",
    description:
      "Released the RIA 4.0 Repository, our centralized industrial data platform, to market.",
  },
  {
    year: "2022",
    title: "International Expansion",
    description:
      "Expanded to 20+ countries across Europe, Africa, and the Middle East.",
  },
  {
    year: "2024",
    title: "Platform Unification",
    description:
      "Launched the unified RIA 4.0 platform with all three tools integrated seamlessly.",
  },
  {
    year: "2026",
    title: "120+ Factories",
    description:
      "Serving over 120 industrial sites worldwide with a growing team of 80+ experts.",
  },
];

const values = [
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "We push the boundaries of industrial technology, constantly evolving our solutions to stay ahead of the curve.",
  },
  {
    icon: Shield,
    title: "Reliability",
    description:
      "Our systems are built for 24/7 industrial environments with 99.9% uptime and enterprise-grade security.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Speed and efficiency are at our core. We help clients achieve measurable productivity gains from day one.",
  },
  {
    icon: Target,
    title: "Client Focus",
    description:
      "Every feature we build starts with understanding our clients' real-world challenges and goals.",
  },
];

const team = [
  {
    name: "Youssef El Amrani",
    role: "CEO & Co-founder",
    bio: "15+ years in industrial engineering and digital transformation.",
  },
  {
    name: "Sarah Dubois",
    role: "CTO",
    bio: "Former lead architect at a major IoT platform, expert in distributed systems.",
  },
  {
    name: "Karim Hassani",
    role: "VP of Product",
    bio: "Product visionary with deep experience in industrial automation software.",
  },
  {
    name: "Elena Petrova",
    role: "Head of Engineering",
    bio: "Specializes in real-time data pipelines and industrial protocol integration.",
  },
];

export default async function AboutPage() {
  const locale = await getServerLocale();
  const tr = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;

  return (
    <main>
      {/* Hero Section */}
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
            {tr("About RIA 4.0", "À propos de RIA 4.0", "حول RIA 4.0")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {tr("Building the Future of", "Construire l'avenir de", "نبني مستقبل")}
            <br />
            <span className="text-accent">{tr("Smart Industry", "l'industrie intelligente", "الصناعة الذكية")}</span>
          </h1>
          <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto">
            We connect data, machines, and people to accelerate Industry 4.0
            adoption for manufacturers worldwide.
          </p>
        </div>
      </section>

      {/* Mission */}
      <SectionWrapper className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium font-sans mb-4">
              {tr("Our Mission", "Notre mission", "مهمتنا")}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              {tr(
                "Making Industry 4.0 Accessible to Everyone",
                "Rendre l'Industrie 4.0 accessible à tous",
                "جعل الصناعة 4.0 متاحة للجميع"
              )}
            </h2>
            <p className="font-sans text-muted leading-relaxed mb-4">
              Too many manufacturers are left behind in the digital revolution —
              not because they lack ambition, but because the tools are too
              complex, too expensive, or too fragmented.
            </p>
            <p className="font-sans text-muted leading-relaxed">
              RIA 4.0 was founded to change that. We build practical,
              integrated, and affordable smart industry solutions that deliver
              results from day one.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card variant="outlined" className="text-center p-6">
              <Globe className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-heading text-2xl font-bold">45+</p>
              <p className="font-sans text-muted text-sm">Countries</p>
            </Card>
            <Card variant="outlined" className="text-center p-6">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="font-heading text-2xl font-bold">80+</p>
              <p className="font-sans text-muted text-sm">Team Members</p>
            </Card>
            <Card variant="outlined" className="text-center p-6">
              <Award className="w-8 h-8 text-success mx-auto mb-3" />
              <p className="font-heading text-2xl font-bold">98%</p>
              <p className="font-sans text-muted text-sm">Satisfaction</p>
            </Card>
            <Card variant="outlined" className="text-center p-6">
              <Calendar className="w-8 h-8 text-info mx-auto mb-3" />
              <p className="font-heading text-2xl font-bold">2019</p>
              <p className="font-sans text-muted text-sm">Founded</p>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <section className="bg-surface py-20">
        <SectionWrapper className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium font-sans mb-4">
              Our Journey
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">
              From Vision to Global Impact
            </h2>
          </div>

          <StaggerContainer className="space-y-0">
            {timeline.map((item, index) => (
              <StaggerItem key={item.year}>
                <div className="flex gap-6 items-start">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                      {item.year}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-16 bg-border" />
                    )}
                  </div>
                  <div className="pb-10">
                    <h3 className="font-heading font-semibold text-lg">
                      {item.title}
                    </h3>
                    <p className="font-sans text-muted text-sm mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SectionWrapper>
      </section>

      {/* Values */}
      <SectionWrapper className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium font-sans mb-4">
            What Drives Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">
            Our Core Values
          </h2>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <StaggerItem key={value.title}>
                <div className="flex gap-5">
                  <div className="shrink-0 p-3 bg-primary/10 rounded-xl text-primary h-fit">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      {value.title}
                    </h3>
                    <p className="font-sans text-muted text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </SectionWrapper>

      {/* Team */}
      <section className="bg-surface py-20">
        <SectionWrapper className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium font-sans mb-4">
              Leadership
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Meet the Team
            </h2>
            <p className="font-sans text-muted max-w-xl mx-auto">
              Engineers, data scientists, and industrial experts united by a
              passion for smart manufacturing.
            </p>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <Card variant="outlined" className="text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-lg mx-auto mb-4">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="font-heading font-semibold">
                    {member.name}
                  </h3>
                  <p className="font-sans text-primary text-sm font-medium">
                    {member.role}
                  </p>
                  <p className="font-sans text-muted text-xs mt-2">
                    {member.bio}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SectionWrapper>
      </section>

      {/* CTA */}
      <SectionWrapper className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
          Want to Join Our Mission?
        </h2>
        <p className="font-sans text-muted mb-8 max-w-xl mx-auto">
          Whether you&apos;re a potential client or want to join the team,
          we&apos;d love to hear from you.
        </p>
        <Link href="/contact">
          <Button size="lg">
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </SectionWrapper>
    </main>
  );
}

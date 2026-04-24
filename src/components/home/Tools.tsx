"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/SectionWrapper";
import { Database, Monitor, Scan, ArrowRight } from "@/components/ui/Icon";

const tools = [
  {
    name: "RIA 4.0 Repository",
    description:
      "Centralized data repository that connects all your industrial assets, processes, and documentation in one intelligent platform.",
    icon: Database,
    href: "/solutions/ria-repository",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    name: "RIA-4.0 TIM",
    description:
      "Total Industrial Monitoring system providing real-time visibility into your operations with predictive analytics and smart alerts.",
    icon: Monitor,
    href: "/solutions/ria-tim",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    name: "RIA 4.0 Scan",
    description:
      "Advanced industrial scanning solution for quality control, asset inspection, and automated compliance verification.",
    icon: Scan,
    href: "/solutions/ria-scan",
    color: "text-success",
    bgColor: "bg-success/10",
  },
];

type ToolsCopy = {
  badge: string;
  title: string;
  description: string;
  learnMore: string;
  items: Array<{ name: string; description: string }>;
};

export function Tools({ copy }: { copy: ToolsCopy }) {
  const localizedTools = tools.map((tool, index) => ({
    ...tool,
    name: copy.items[index]?.name ?? tool.name,
    description: copy.items[index]?.description ?? tool.description,
  }));

  return (
    <SectionWrapper className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-14">
        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium font-sans mb-4">
          {copy.badge}
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
          {copy.title}
        </h2>
        <p className="font-sans text-muted max-w-2xl mx-auto">
          {copy.description}
        </p>
      </div>

      <StaggerContainer className="grid md:grid-cols-3 gap-8">
        {localizedTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <StaggerItem key={tool.name}>
              <Link href={tool.href} className="block h-full group">
                <Card
                  variant="interactive"
                  className="h-full flex flex-col items-center text-center gap-5 p-8"
                >
                  <div
                    className={`${tool.bgColor} ${tool.color} p-4 rounded-2xl transition-transform group-hover:scale-110`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="font-heading text-xl font-semibold">
                    {tool.name}
                  </h3>

                  <p className="font-sans text-muted text-sm leading-relaxed">
                    {tool.description}
                  </p>

                  <span className="inline-flex items-center gap-1 text-primary font-medium text-sm mt-auto pt-4 group-hover:gap-2 transition-all">
                    {copy.learnMore}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Card>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}

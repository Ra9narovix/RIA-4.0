"use client";

import Link from "next/link";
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
} from "@/components/ui/Icon";

const sectors = [
  {
    name: "Manufacturing",
    description: "Smart production lines with real-time quality control",
    icon: Factory,
  },
  {
    name: "Energy",
    description: "Predictive maintenance for power generation assets",
    icon: BatteryCharging,
  },
  {
    name: "Logistics",
    description: "End-to-end supply chain visibility and optimization",
    icon: Truck,
  },
  {
    name: "Healthcare",
    description: "Equipment monitoring and compliance automation",
    icon: Heart,
  },
  {
    name: "Automotive",
    description: "Assembly line digitization and defect detection",
    icon: Car,
  },
  {
    name: "Agro-industry",
    description: "Precision agriculture and processing automation",
    icon: Wheat,
  },
];

type IndustriesCopy = {
  badge: string;
  title: string;
  description: string;
  viewAll: string;
  items: Array<{ name: string; description: string }>;
};

export function Industries({ copy }: { copy: IndustriesCopy }) {
  const localizedSectors = sectors.map((sector, index) => ({
    ...sector,
    name: copy.items[index]?.name ?? sector.name,
    description: copy.items[index]?.description ?? sector.description,
  }));

  return (
    <SectionWrapper className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-14">
        <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium font-sans mb-4">
          {copy.badge}
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
          {copy.title}
        </h2>
        <p className="font-sans text-muted max-w-2xl mx-auto">
          {copy.description}
        </p>
      </div>

      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {localizedSectors.map((sector) => {
          const Icon = sector.icon;
          return (
            <StaggerItem key={sector.name}>
              <Link href="/sectors" className="block group">
                <div className="flex items-start gap-4 p-5 rounded-xl bg-surface border border-transparent hover:border-primary/20 hover:shadow-md transition-all duration-300">
                  <div className="shrink-0 p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold mb-1">
                      {sector.name}
                    </h3>
                    <p className="font-sans text-muted text-sm">
                      {sector.description}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <div className="text-center mt-10">
        <Link
          href="/sectors"
          className="inline-flex items-center gap-2 font-sans text-primary font-medium hover:underline"
        >
          {copy.viewAll}
          <span className="text-lg">→</span>
        </Link>
      </div>
    </SectionWrapper>
  );
}

"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Factory, Globe, TrendingUp, Award } from "@/components/ui/Icon";

function Counter({
  value,
  suffix = "+",
  inView,
}: {
  value: number;
  suffix?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    const stepTime = duration / steps;

    const interval = setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        clearInterval(interval);
      }
      setCount(Math.floor(start));
    }, stepTime);

    return () => clearInterval(interval);
  }, [value, inView]);

  return (
    <span className="text-4xl md:text-5xl font-heading font-bold">
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 120,
    suffix: "+",
    label: "Factories Connected",
    description: "Industrial sites running our platform",
    icon: Factory,
  },
  {
    value: 45,
    suffix: "+",
    label: "Countries Served",
    description: "Global presence across continents",
    icon: Globe,
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Based on annual customer surveys",
    icon: Award,
  },
  {
    value: 3,
    suffix: "x",
    label: "Productivity Gain",
    description: "Average improvement after adoption",
    icon: TrendingUp,
  },
];

type StatsCopy = {
  title: string;
  description: string;
  items: Array<{ label: string; description: string }>;
};

export function Stats({ copy }: { copy: StatsCopy }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const localizedStats = stats.map((stat, index) => ({
    ...stat,
    label: copy.items[index]?.label ?? stat.label,
    description: copy.items[index]?.description ?? stat.description,
  }));

  return (
    <section className="relative bg-secondary text-white py-20 md:py-28 overflow-hidden">
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div ref={ref} className="relative max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            {copy.title}
          </h2>
          <p className="font-sans text-white/60 max-w-xl mx-auto">
            {copy.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {localizedStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="text-center space-y-3"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  inView={inView}
                />
                <p className="font-heading text-sm font-semibold text-white/90">
                  {stat.label}
                </p>
                <p className="font-sans text-xs text-white/50 hidden md:block">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

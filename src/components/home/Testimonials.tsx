"use client";

import { Card } from "@/components/ui/Card";
import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/SectionWrapper";
import { Quote, Star } from "@/components/ui/Icon";

const testimonials = [
  {
    quote:
      "RIA 4.0 transformed our entire production line. We reduced downtime by 40% and increased output quality to levels we never thought possible.",
    name: "Ahmed Benali",
    role: "Operations Director",
    company: "Atlas Manufacturing",
    rating: 5,
  },
  {
    quote:
      "The real-time monitoring capabilities gave us unprecedented visibility into our energy grid. We now predict failures before they happen.",
    name: "Sophie Laurent",
    role: "CTO",
    company: "EnergyTech Solutions",
    rating: 5,
  },
  {
    quote:
      "Implementing the RIA 4.0 Scan reduced our quality control time by 60%. The ROI was visible within the first quarter of deployment.",
    name: "Carlos Mendes",
    role: "Plant Manager",
    company: "AutoParts Global",
    rating: 5,
  },
];

type TestimonialsCopy = {
  badge: string;
  title: string;
  description: string;
};

export function Testimonials({ copy }: { copy: TestimonialsCopy }) {
  return (
    <SectionWrapper className="max-w-7xl mx-auto px-6 pb-8">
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
        {testimonials.map((testimonial) => (
          <StaggerItem key={testimonial.name}>
            <Card variant="outlined" className="h-full flex flex-col p-8">
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-sans text-foreground/80 leading-relaxed mb-6 flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-sm">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm">
                      {testimonial.name}
                    </p>
                    <p className="font-sans text-muted text-xs">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}

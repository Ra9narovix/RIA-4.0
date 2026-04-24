"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icon";

type CtaCopy = {
  title: string;
  description: string;
  demo: string;
  explore: string;
};

export function CTA({ copy }: { copy: CtaCopy }) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <motion.div
        className="relative max-w-3xl mx-auto px-6 text-center text-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
          {copy.title}
        </h2>
        <p className="font-sans text-white/80 text-lg mb-8 max-w-xl mx-auto">
          {copy.description}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/contact">
            <Button
              size="lg"
              variant="accent"
            >
              {copy.demo}
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/solutions">
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              {copy.explore}
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

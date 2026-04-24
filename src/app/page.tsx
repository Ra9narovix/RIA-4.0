import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Tools } from "@/components/home/Tools";
import { Stats } from "@/components/home/Stats";
import { Industries } from "@/components/home/Industries";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("home", locale);
}

export default async function Home() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <main className="flex flex-col gap-20 md:gap-28">
      <Hero copy={messages.home.hero} />
      <Tools copy={messages.home.tools} />
      <Stats copy={messages.home.stats} />
      <Industries copy={messages.home.industries} />
      <Testimonials copy={messages.home.testimonials} />
      <CTA copy={messages.home.cta} />
    </main>
  );
}

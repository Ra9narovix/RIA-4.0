import { Hero } from "@/components/home/Hero";
import { Tools } from "@/components/home/Tools";
import { Stats } from "@/components/home/Stats";
import { Industries } from "@/components/home/Industries";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main className="flex flex-col gap-24">
      <Hero />
      <Tools />
      <Stats />
      <Industries />
      <Testimonials />
    </main>
  );
}

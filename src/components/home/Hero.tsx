import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center bg-surface">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
        <h1 className="font-heading text-4xl md:text-6xl">
          Powering Industry 4.0
        </h1>

        <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
          Smart tools for automation, monitoring, and data-driven
          industrial performance.
        </p>

        <div className="flex justify-center gap-4">
          <Link href="/solutions">
            <Button>Our Solutions</Button>
          </Link>

          <Link href="/contact">
            <Button variant="secondary">Contact Us</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

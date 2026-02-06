import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { FactoryIcon } from "@/components/ui/Icon";

export function Tools() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="font-heading text-3xl mb-10 text-center">
        Our Core Tools
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {["Automation", "Monitoring", "Analytics"].map((tool) => (
          <Link key={tool} href="/solutions">
            <div className="cursor-pointer hover:scale-105 transition">
              <Card>
                <div className="flex flex-col items-center text-center gap-4">
                  <FactoryIcon />
                  <h3 className="font-heading text-xl">{tool}</h3>
                  <p className="font-sans text-gray-600">
                    High-performance industrial solution.
                  </p>
                </div>
              </Card>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

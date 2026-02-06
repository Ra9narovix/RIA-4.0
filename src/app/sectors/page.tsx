import { Card } from "@/components/ui/Card";

const sectors = [
  "Manufacturing",
  "Energy",
  "Logistics",
  "Healthcare",
  "Automotive",
  "Agro-industry",
];

export default function SectorsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="font-heading text-4xl mb-12 text-center">
        Industrial Sectors
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sectors.map((sector) => (
          <Card key={sector}>
            <h2 className="font-heading text-xl">{sector}</h2>
            <p className="font-sans text-gray-600 mt-2">
              Tailored Industry 4.0 solutions for this sector.
            </p>
          </Card>
        ))}
      </div>
    </main>
  );
}

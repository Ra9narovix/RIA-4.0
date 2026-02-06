import { Card } from "@/components/ui/Card";

export default function SolutionsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="font-heading text-4xl mb-12 text-center">
        Our Solutions
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {["Automation", "Monitoring", "Analytics"].map((solution) => (
          <Card key={solution}>
            <h2 className="font-heading text-xl mb-2">{solution}</h2>
            <p className="font-sans text-gray-600">
              Scalable industrial solution designed to optimize operations.
            </p>
          </Card>
        ))}
      </div>
    </main>
  );
}

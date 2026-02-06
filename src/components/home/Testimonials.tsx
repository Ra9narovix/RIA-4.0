import { Card } from "@/components/ui/Card";

export function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="font-heading text-3xl mb-10 text-center">
        What Our Clients Say
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {["CEO, Factory A", "CTO, Energy Corp", "Manager, Logistics X"].map(
          (client, index) => (
            <Card key={index}>
              <p className="font-sans text-gray-600">
                “This platform transformed our industrial processes and
                improved productivity dramatically.”
              </p>
              <p className="mt-4 font-heading">{client}</p>
            </Card>
          )
        )}
      </div>
    </section>
  );
}

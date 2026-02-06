import Link from "next/link";

export function Industries() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="font-heading text-3xl mb-10 text-center">
        Industrial Sectors
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {["Manufacturing", "Energy", "Logistics", "Healthcare"].map(
          (sector) => (
            <Link key={sector} href="/sectors">
              <div className="p-6 bg-surface rounded-xl font-sans cursor-pointer hover:bg-primary hover:text-white transition">
                {sector}
              </div>
            </Link>
          )
        )}
      </div>
    </section>
  );
}

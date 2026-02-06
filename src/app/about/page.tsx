export default function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-20 space-y-12">
      <h1 className="font-heading text-4xl">About Us</h1>

      <section>
        <h2 className="font-heading text-2xl mb-2">Our Story</h2>
        <p className="font-sans text-gray-600">
          Founded to accelerate Industry 4.0 adoption, our mission is to
          connect data, machines, and people.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-2xl mb-2">Our Team</h2>
        <p className="font-sans text-gray-600">
          Engineers, data scientists, and industrial experts working
          together to build smart solutions.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-2xl mb-2">Our Values</h2>
        <ul className="list-disc list-inside font-sans text-gray-600">
          <li>Innovation</li>
          <li>Reliability</li>
          <li>Performance</li>
        </ul>
      </section>
    </main>
  );
}

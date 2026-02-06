"use client";

import { useEffect, useState } from "react";

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += Math.ceil(value / 50);
      if (start >= value) {
        start = value;
        clearInterval(interval);
      }
      setCount(start);
    }, 30);

    return () => clearInterval(interval);
  }, [value]);

  return <span className="text-4xl font-heading">{count}+</span>;
}

export function Stats() {
  return (
    <section className="bg-secondary text-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
        <div>
          <Counter value={120} />
          <p className="font-sans">Factories Connected</p>
        </div>
        <div>
          <Counter value={45} />
          <p className="font-sans">Countries Served</p>
        </div>
        <div>
          <Counter value={98} />
          <p className="font-sans">Client Satisfaction</p>
        </div>
      </div>
    </section>
  );
}

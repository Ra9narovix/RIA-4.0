import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-secondary text-white p-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans">
          © 2026 – Industrial 4.0
        </p>

        <div className="flex gap-4 font-sans">
          <Link href="/about">About</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

export function Header() {
  return (
    <header className="border-b bg-background">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="font-heading text-xl">
          Industrial 4.0
        </Link>

        <ul className="hidden md:flex gap-6 font-sans">
          <li>
            <Link href="/about" className="hover:text-primary">
              About
            </Link>
          </li>
          <li>
            <Link href="/solutions" className="hover:text-primary">
              Solutions
            </Link>
          </li>
          <li>
            <Link href="/sectors" className="hover:text-primary">
              Sectors
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

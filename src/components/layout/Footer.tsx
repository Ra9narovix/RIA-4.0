import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
} from "@/components/ui/Icon";

type FooterMessages = {
  footer: {
    description: string;
    solutions: string;
    company: string;
    contact: string;
    overview: string;
    aboutUs: string;
    sectors: string;
    blog: string;
    rights: string;
    privacy: string;
    terms: string;
  };
};

type FooterProps = {
  messages: FooterMessages;
};

export function Footer({ messages }: FooterProps) {
  const links = {
    solutions: [
      { href: "/solutions", label: messages.footer.overview },
      { href: "/solutions/ria-repository", label: "RIA 4.0 Repository" },
      { href: "/solutions/ria-tim", label: "AFRIA-4.0 TIM" },
      { href: "/solutions/ria-scan", label: "RIA 4.0 Scan" },
    ],
    company: [
      { href: "/about", label: messages.footer.aboutUs },
      { href: "/blog", label: messages.footer.blog },
      { href: "/sectors", label: messages.footer.sectors },
      { href: "/contact", label: messages.footer.contact },
    ],
  };
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-vic.jpeg"
                alt="VIC Advanced Tech"
                width={140}
                height={46}
                sizes="(max-width: 768px) 120px, 140px"
                loading="lazy"
                className="h-10 w-auto brightness-110"
              />
            </Link>
            <p className="text-white/70 font-sans text-sm leading-relaxed">
              {messages.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-white/10 hover:bg-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-2 rounded-lg bg-white/10 hover:bg-accent transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">
              {messages.footer.solutions}
            </h3>
            <ul className="space-y-2.5 font-sans">
              {links.solutions.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-accent transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">
              {messages.footer.company}
            </h3>
            <ul className="space-y-2.5 font-sans">
              {links.company.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-accent transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">
              {messages.footer.contact}
            </h3>
            <ul className="space-y-3 font-sans text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <span>Casablanca, Morocco</span>
              </li>
              <li>
                <a
                  href="mailto:contact@ria40.com"
                  className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>contact@ria40.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+212500000000"
                  className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>+212 5 00 00 00 00</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50 font-sans">
          <p>
            &copy; {new Date().getFullYear()} RIA 4.0. {messages.footer.rights}
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">
              {messages.footer.privacy}
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              {messages.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

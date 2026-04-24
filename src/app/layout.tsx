import type { Metadata } from "next";
import "./globals.css";
import { montserrat, openSans, cairo } from "./fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getMessages, isRtlLocale } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { getMetadataBase } from "@/lib/site-url";
import { openGraphLocale } from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    metadataBase: getMetadataBase(),
    title: {
      default: "RIA 4.0 – Smart Industrial Solutions",
      template: "%s | RIA 4.0",
    },
    description:
      "Accelerating Industry 4.0 adoption with smart tools for automation, monitoring, and data-driven industrial performance.",
    keywords: [
      "Industry 4.0",
      "Industrial Automation",
      "Smart Manufacturing",
      "IoT",
      "Digital Transformation",
    ],
    openGraph: {
      type: "website",
      locale: openGraphLocale(locale),
      siteName: "RIA 4.0",
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();
  const messages = getMessages(locale);
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${openSans.variable} ${cairo.variable} antialiased`}
      >
        <I18nProvider value={{ locale, messages }}>
          <Header locale={locale} messages={messages} />
          <div id="main-content">{children}</div>
          <Footer messages={messages} />
        </I18nProvider>
      </body>
    </html>
  );
}

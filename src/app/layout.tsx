import "./globals.css";
import { montserrat, openSans, cairo } from "./fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${openSans.variable} ${cairo.variable}`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import { Montserrat, Open_Sans, Cairo } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const cairo = Cairo({
  subsets: ["latin"],
  variable: "--font-cairo",
  display: "swap",
  weight: ["400", "600", "700"],
});

import { Montserrat, Open_Sans, Cairo } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export const cairo = Cairo({
  subsets: ["latin"],
  variable: "--font-cairo",
});

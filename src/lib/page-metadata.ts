import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import {
  PAGE_SEO,
  getPageSeoCopy,
  openGraphLocale,
  type PageSeoKey,
} from "@/lib/page-seo";

export function buildPageMetadata(key: PageSeoKey, locale: Locale): Metadata {
  const { title, description } = getPageSeoCopy(key, locale);
  const path = PAGE_SEO[key].path;
  const og = openGraphLocale(locale);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: og,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

import { cookies, headers } from "next/headers";
import { isLocale, type Locale } from "@/lib/i18n";

export async function getServerLocale(): Promise<Locale> {
  const store = await cookies();
  const cookieLocale = store.get("ria_locale")?.value;
  if (cookieLocale && isLocale(cookieLocale)) return cookieLocale;

  const accept = (await headers()).get("accept-language")?.toLowerCase() ?? "";
  if (accept.includes("ar")) return "ar";
  if (accept.includes("fr")) return "fr";
  return "en";
}

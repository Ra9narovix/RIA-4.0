import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "@/components/ui/Icon";
import { getServerLocale } from "@/lib/i18n-server";

export default async function NotFound() {
  const locale = await getServerLocale();
  const t = (en: string, fr: string, ar: string) =>
    locale === "fr" ? fr : locale === "ar" ? ar : en;
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      {/* Large 404 */}
      <div className="relative mb-8">
        <span className="font-heading text-[10rem] md:text-[14rem] font-bold text-surface-alt leading-none select-none">
          404
        </span>
        <span className="absolute inset-0 flex items-center justify-center font-heading text-5xl md:text-6xl font-bold text-primary">
          {t("Oops!", "Oups !", "عذرًا!")}
        </span>
      </div>

      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-3">
        {t("Page Not Found", "Page introuvable", "الصفحة غير موجودة")}
      </h1>
      <p className="font-sans text-muted mb-8 max-w-md">
        {t(
          "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
          "La page que vous cherchez n'existe pas ou a été déplacée. Revenons à l'essentiel.",
          "الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح."
        )}
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/">
          <Button size="lg">
            <ArrowLeft className="w-5 h-5" />
            {t("Back to Home", "Retour à l'accueil", "العودة إلى الرئيسية")}
          </Button>
        </Link>
        <Link href="/contact">
          <Button size="lg" variant="outline">
            {t("Contact Support", "Contacter le support", "اتصل بالدعم")}
          </Button>
        </Link>
      </div>
      
    </main>
  );
}

import type { Metadata } from "next";
import { ProductPageLayout } from "@/components/solutions/ProductPageLayout";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("solutionsRiaScan", locale);
}

export default function RiaScanPage() {
  return (
    <ProductPageLayout
      name="RIA 4.0 Scan"
      tagline="Smart Industrial Scanning"
      description="Advanced scanning solution for quality control, asset inspection, and automated compliance verification. Reduce manual inspection time by 60% with AI-powered analysis."
      icon="Scan"
      color="text-success"
      bgColor="bg-success/10"
      features={[
        {
          icon: "Eye",
          title: "AI Visual Inspection",
          description:
            "Computer vision models trained on your specific products detect defects, anomalies, and quality deviations with 99.2% accuracy.",
        },
        {
          icon: "Scan",
          title: "Barcode & QR Scanning",
          description:
            "Instant scanning for asset tracking, inventory management, and traceability. Supports 1D, 2D, and custom industrial codes.",
        },
        {
          icon: "Shield",
          title: "Compliance Verification",
          description:
            "Automated compliance checks against industry standards (ISO, FDA, GMP). Generate audit-ready reports with a single click.",
        },
        {
          icon: "Cpu",
          title: "Defect Classification",
          description:
            "AI automatically classifies detected defects by type and severity, enabling prioritized corrective actions and trend analysis.",
        },
        {
          icon: "Target",
          title: "Digital Twin Integration",
          description:
            "Link scan data to digital twins of your assets for a complete, living model of your industrial environment.",
        },
        {
          icon: "FileText",
          title: "Automated Reporting",
          description:
            "Generate detailed inspection reports automatically. Schedule recurring reports and share with stakeholders effortlessly.",
        },
      ]}
      benefits={[
        "Reduce manual quality inspection time by 60%",
        "Achieve 99.2% defect detection accuracy",
        "Ensure compliance with automated standards verification",
        "Eliminate paper-based inspection workflows",
        "Track asset condition over time with historical scan data",
        "Integrate scan data with your existing quality systems",
      ]}
      screenshots={[
        "Scan interface — real-time defect detection overlay",
        "Quality dashboard — defect trends and classification",
        "Compliance report — automated standards verification",
        "Asset inspection — scan history and condition tracking",
      ]}
    />
  );
}

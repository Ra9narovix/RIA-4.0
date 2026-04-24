import type { Metadata } from "next";
import { ProductPageLayout } from "@/components/solutions/ProductPageLayout";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("solutionsRiaTim", locale);
}

export default function RiaTimPage() {
  return (
    <ProductPageLayout
      name="RIA-4.0 TIM"
      tagline="Total Industrial Monitoring"
      description="Real-time visibility into your entire operation with predictive analytics, smart alerts, and customizable dashboards. Know what's happening — and what's coming — before problems arise."
      icon="Monitor"
      color="text-accent"
      bgColor="bg-accent/10"
      features={[
        {
          icon: "Monitor",
          title: "Real-Time Dashboards",
          description:
            "Fully customizable dashboards displaying live KPIs, production metrics, and equipment status. Drag-and-drop widgets for maximum flexibility.",
        },
        {
          icon: "Activity",
          title: "Predictive Maintenance",
          description:
            "AI-powered algorithms analyze sensor data patterns to predict equipment failures days before they happen, reducing unplanned downtime.",
        },
        {
          icon: "BarChart3",
          title: "Historical Analytics",
          description:
            "Deep-dive into historical trends, compare periods, and identify patterns that drive informed decisions for process optimization.",
        },
        {
          icon: "Zap",
          title: "Smart Alert System",
          description:
            "Set custom alert thresholds based on any metric. Receive instant notifications via email, SMS, or mobile push when conditions are met.",
        },
        {
          icon: "Globe",
          title: "Multi-Site Monitoring",
          description:
            "Monitor all your factories and facilities from a single pane of glass. Compare performance across sites and identify best practices.",
        },
        {
          icon: "Cpu",
          title: "IoT Integration",
          description:
            "Native support for industrial protocols including OPC-UA, MQTT, Modbus, and S7. Connect any sensor or PLC in minutes.",
        },
      ]}
      benefits={[
        "Reduce unplanned downtime by up to 40%",
        "Improve OEE scores with real-time visibility",
        "Detect anomalies before they become failures",
        "Access production data from anywhere on any device",
        "Make data-driven decisions with historical analytics",
        "Scale monitoring across your entire organization",
      ]}
      screenshots={[
        "Live monitoring dashboard — production KPIs and status",
        "Predictive maintenance — failure probability and recommendations",
        "Alert configuration — threshold setup and notification routing",
        "Multi-site view — comparative performance analytics",
      ]}
    />
  );
}

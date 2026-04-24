import type { Metadata } from "next";
import { ProductPageLayout } from "@/components/solutions/ProductPageLayout";
import { getServerLocale } from "@/lib/i18n-server";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return buildPageMetadata("solutionsRiaRepository", locale);
}

export default function RiaRepositoryPage() {
  return (
    <ProductPageLayout
      name="RIA 4.0 Repository"
      tagline="Your Industrial Data, Unified"
      description="A centralized data repository that connects all your industrial assets, processes, and documentation in one intelligent platform. Eliminate data silos and make faster, smarter decisions."
      icon="Database"
      color="text-primary"
      bgColor="bg-primary/10"
      features={[
        {
          icon: "Database",
          title: "Centralized Data Hub",
          description:
            "Unify all your industrial data — from machine logs and sensor readings to documentation and compliance records — in a single, searchable repository.",
        },
        {
          icon: "FileText",
          title: "Smart Document Management",
          description:
            "Automatically organize, version, and link technical documents to their relevant assets and processes. Never lose a manual or specification again.",
        },
        {
          icon: "Shield",
          title: "Role-Based Access Control",
          description:
            "Granular permissions ensure the right people have access to the right data. Supports SSO, LDAP, and multi-factor authentication.",
        },
        {
          icon: "Layers",
          title: "Multi-Source Ingestion",
          description:
            "Connect to SCADA, MES, ERP, and IoT platforms. Automated data ingestion supports REST APIs, MQTT, OPC-UA, and file imports.",
        },
        {
          icon: "Eye",
          title: "Full Audit Trail",
          description:
            "Track every data change, access event, and document revision with comprehensive, tamper-proof audit logs for compliance.",
        },
        {
          icon: "Settings",
          title: "Custom Taxonomies",
          description:
            "Define custom data models and taxonomies that match your specific industrial processes, nomenclature, and organizational structure.",
        },
      ]}
      benefits={[
        "Reduce time spent searching for data by 70%",
        "Eliminate duplicate and outdated documentation",
        "Ensure regulatory compliance with automated audit trails",
        "Onboard new staff faster with centralized knowledge",
        "Integrate seamlessly with your existing IT infrastructure",
        "Scale from a single site to hundreds of locations",
      ]}
      screenshots={[
        "Dashboard overview — asset hierarchy and search",
        "Document management — versioning and linking",
        "Data ingestion — source configuration and monitoring",
        "Audit trail — activity log and compliance reports",
      ]}
    />
  );
}

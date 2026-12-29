import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  LeadImagePreload,
  OtherPagesPreload,
} from "@/components/PageImagePreloads";
import { PageView } from "@/components/PageView";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { pressJsonLd } from "@/lib/structured-data";

const title = `${siteConfig.name} — Press`;

export const metadata: Metadata = {
  title: "Press",
  description: pageDescriptions.press,
  alternates: {
    canonical: "/press",
  },
  openGraph: {
    title,
    description: pageDescriptions.press,
    url: "/press",
    type: "website",
  },
  twitter: {
    title,
    description: pageDescriptions.press,
  },
};

export default function PressPage() {
  return (
    <>
      <LeadImagePreload path="/press" />
      <JsonLd data={pressJsonLd()} />
      <PageView initial="/press" />
      <OtherPagesPreload current="/press" />
    </>
  );
}

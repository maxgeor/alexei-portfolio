import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  LeadImagePreload,
  OtherPagesPreload,
} from "@/components/PageImagePreloads";
import { PageView } from "@/components/PageView";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { exhibitionJsonLd } from "@/lib/structured-data";

const title = `${siteConfig.name} — Exhibition Views`;

export const metadata: Metadata = {
  title: "Exhibition Views",
  description: pageDescriptions.exhibitions,
  alternates: {
    canonical: "/exhibitions",
  },
  openGraph: {
    title,
    description: pageDescriptions.exhibitions,
    url: "/exhibitions",
    type: "website",
  },
  twitter: {
    title,
    description: pageDescriptions.exhibitions,
  },
};

export default function ExhibitionsPage() {
  return (
    <>
      <LeadImagePreload path="/exhibitions" />
      <JsonLd data={exhibitionJsonLd()} />
      <PageView initial="/exhibitions" />
      <OtherPagesPreload current="/exhibitions" />
    </>
  );
}

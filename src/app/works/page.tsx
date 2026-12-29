import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  LeadImagePreload,
  OtherPagesPreload,
} from "@/components/PageImagePreloads";
import { PageView } from "@/components/PageView";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { worksItemListJsonLd } from "@/lib/structured-data";

const title = `${siteConfig.name} — Recent Works`;

export const metadata: Metadata = {
  title: "Recent Works",
  description: pageDescriptions.works,
  alternates: {
    canonical: "/works",
  },
  openGraph: {
    title,
    description: pageDescriptions.works,
    url: "/works",
    type: "website",
  },
  twitter: {
    title,
    description: pageDescriptions.works,
  },
};

export default function WorksPage() {
  return (
    <>
      <LeadImagePreload path="/works" />
      <JsonLd data={worksItemListJsonLd()} />
      <PageView initial="/works" />
      <OtherPagesPreload current="/works" />
    </>
  );
}

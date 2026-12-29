import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  LeadImagePreload,
  OtherPagesPreload,
} from "@/components/PageImagePreloads";
import { PageView } from "@/components/PageView";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { contactPageJsonLd } from "@/lib/structured-data";

const title = `${siteConfig.name} — Contact`;

export const metadata: Metadata = {
  title: "Contact",
  description: pageDescriptions.contact,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title,
    description: pageDescriptions.contact,
    url: "/contact",
    type: "website",
  },
  twitter: {
    title,
    description: pageDescriptions.contact,
  },
};

export default function ContactPage() {
  return (
    <>
      <LeadImagePreload path="/contact" />
      <JsonLd data={contactPageJsonLd()} />
      <PageView initial="/contact" />
      <OtherPagesPreload current="/contact" />
    </>
  );
}

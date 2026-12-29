import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  LeadImagePreload,
  OtherPagesPreload,
} from "@/components/PageImagePreloads";
import { PageView } from "@/components/PageView";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { aboutPageJsonLd } from "@/lib/structured-data";

const title = `${siteConfig.name} — About`;

export const metadata: Metadata = {
  title: "About",
  description: pageDescriptions.about,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title,
    description: pageDescriptions.about,
    url: "/about",
    type: "profile",
    firstName: siteConfig.givenName,
    lastName: siteConfig.familyName,
  },
  twitter: {
    title,
    description: pageDescriptions.about,
  },
};

export default function AboutPage() {
  return (
    <>
      <LeadImagePreload path="/about" />
      <JsonLd data={aboutPageJsonLd()} />
      <PageView initial="/about" />
      <OtherPagesPreload current="/about" />
    </>
  );
}

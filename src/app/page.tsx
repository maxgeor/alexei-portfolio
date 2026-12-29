import type { Metadata } from "next";
import {
  LeadImagePreload,
  OtherPagesPreload,
} from "@/components/PageImagePreloads";
import { PageView } from "@/components/PageView";
import { pageDescriptions, siteConfig } from "@/lib/site";

const homeTitle = siteConfig.name;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: pageDescriptions.home,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description: pageDescriptions.home,
    url: "/",
    type: "profile",
    firstName: siteConfig.givenName,
    lastName: siteConfig.familyName,
  },
  twitter: {
    title: homeTitle,
    description: pageDescriptions.home,
  },
};

export default function HomePage() {
  return (
    <>
      <LeadImagePreload path="/" />
      <PageView initial="/" />
      <OtherPagesPreload current="/" />
    </>
  );
}

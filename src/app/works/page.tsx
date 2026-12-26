import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { WorksGallery } from "@/components/WorksGallery";
import { recentWorks } from "@/data/content";
import { worksPreloadLinks } from "@/lib/home-preload";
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
  const worksPreload = worksPreloadLinks(recentWorks[0].image);

  return (
    <main className="site-shell space-y-5 pb-[20px]">
      <link
        rel="preload"
        as="image"
        href={worksPreload.src}
        imageSrcSet={worksPreload.srcSet}
        imageSizes="(max-width: 48rem) calc(100vw - 40px), 728px"
        fetchPriority="high"
      />
      <JsonLd data={worksItemListJsonLd()} />
      <h1 className="sr-only">{title}</h1>
      <WorksGallery images={recentWorks} />
    </main>
  );
}

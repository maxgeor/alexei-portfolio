import type { Metadata } from "next";
import { HomeHero } from "@/components/HomeHero";
import { HomePageLink } from "@/components/HomePageLink";
import { ImagePreload } from "@/components/ImagePreload";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { homeHeroPreloadLinks } from "@/lib/home-preload";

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
  const heroPreload = homeHeroPreloadLinks();

  return (
    <main className="relative flex min-h-0 flex-1 items-center justify-center pb-[20px]">
      <ImagePreload
        picture={heroPreload.mobile}
        sizes="calc(100vw - 40px)"
        media="(max-width: 47.99rem)"
      />
      <ImagePreload
        picture={heroPreload.desktop}
        sizes="728px"
        media="(min-width: 48rem)"
      />
      <HomePageLink />
      <div className="site-shell pointer-events-none relative z-0 w-full">
        <h1 className="sr-only">{siteConfig.name}</h1>
        <p className="sr-only">
          Official website of Montreal-based painter {siteConfig.name}. Also known
          as {siteConfig.alternateNames.slice(0, 2).join(", ")}.
        </p>
        <HomeHero />
      </div>
    </main>
  );
}

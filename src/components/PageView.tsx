"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AboutContent } from "@/components/AboutContent";
import { ContactContent } from "@/components/ContactContent";
import { ExhibitionContent } from "@/components/ExhibitionContent";
import { HomeHero } from "@/components/HomeHero";
import { HomePageLink } from "@/components/HomePageLink";
import { PressItem } from "@/components/PressItem";
import { WorksGallery } from "@/components/WorksGallery";
import { pressItems, recentWorks } from "@/data/content";
import { isPagePath, pages, type PagePath } from "@/lib/pages";
import { siteConfig } from "@/lib/site";

function PageTitle({ path }: { path: PagePath }) {
  return <h1 className="sr-only">{pages[path].title}</h1>;
}

function HomeView() {
  return (
    <main className="relative flex min-h-0 flex-1 items-center justify-center pb-[20px]">
      <HomePageLink />
      <div className="site-shell pointer-events-none relative z-0 w-full">
        <PageTitle path="/" />
        <p className="sr-only">
          Official website of Montreal-based painter {siteConfig.name}. Also known
          as {siteConfig.alternateNames.slice(0, 2).join(", ")}.
        </p>
        <HomeHero />
      </div>
    </main>
  );
}

function WorksView() {
  return (
    <main className="site-shell space-y-5 pb-[20px]">
      <PageTitle path="/works" />
      <WorksGallery images={recentWorks} />
    </main>
  );
}

function ExhibitionsView() {
  return (
    <main className="site-shell pb-[20px] text-pretty">
      <PageTitle path="/exhibitions" />
      <ExhibitionContent />
    </main>
  );
}

function AboutView() {
  return (
    <main className="site-shell space-y-5 pb-[20px]">
      <PageTitle path="/about" />
      <AboutContent />
    </main>
  );
}

function PressView() {
  return (
    <main className="pb-[20px] text-pretty">
      <PageTitle path="/press" />
      <ul className="m-0 flex list-none flex-col gap-6 p-0">
        {pressItems.map((item) => {
          const key = item.type === "link" ? item.url : item.quoteEn;
          return <PressItem key={key} item={item} />;
        })}
      </ul>
    </main>
  );
}

function ContactView() {
  return (
    <main className="site-shell space-y-5 pb-[20px]">
      <PageTitle path="/contact" />
      <ContactContent />
    </main>
  );
}

const views: Record<PagePath, () => React.ReactNode> = {
  "/": HomeView,
  "/works": WorksView,
  "/exhibitions": ExhibitionsView,
  "/about": AboutView,
  "/press": PressView,
  "/contact": ContactView,
};

/**
 * Every main route renders this. The server sends the HTML for `initial`, and
 * after that `PageLink` switches pages in the browser with no request.
 */
export function PageView({ initial }: { initial: PagePath }) {
  const pathname = usePathname();
  const path = isPagePath(pathname) ? pathname : initial;
  const View = views[path];

  useEffect(() => {
    document.title = pages[path].title;
  }, [path]);

  return <View key={path} />;
}

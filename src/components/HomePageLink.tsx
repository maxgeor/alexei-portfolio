"use client";

import { PageLink } from "@/components/PageLink";
import { ui } from "@/data/content";
import { useLanguage } from "@/components/LanguageProvider";

export function HomePageLink() {
  const { lang } = useLanguage();

  return (
    <PageLink
      href="/works"
      className="absolute inset-0 z-10"
      aria-label={ui.works[lang]}
    />
  );
}

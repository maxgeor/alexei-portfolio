"use client";

import { ResponsivePicture } from "@/components/ResponsivePicture";
import { homeImage } from "@/data/content";
import { useLanguage } from "@/components/LanguageProvider";

export function HomeHero() {
  const { lang } = useLanguage();

  return (
    <ResponsivePicture
      alt={homeImage.alt[lang]}
      className="block h-auto max-h-[calc(100dvh-8rem)] w-full object-contain"
      preload
      src={homeImage.mobile.image}
      desktopSrc={homeImage.desktop.image}
    />
  );
}

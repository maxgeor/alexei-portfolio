"use client";

import { ResponsivePicture } from "@/components/ResponsivePicture";
import { aboutCopy, aboutImage } from "@/data/content";
import { useLanguage } from "@/components/LanguageProvider";

export function AboutContent() {
  const { lang } = useLanguage();

  return (
    <>
      <div className="max-w-[75ch] space-y-5">
        <div
          lang="en"
          className={lang === "en" ? "space-y-5" : "hidden"}
          hidden={lang !== "en"}
        >
          {aboutCopy.paragraphs.en.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div
          lang="fr"
          className={lang === "fr" ? "space-y-5" : "hidden"}
          hidden={lang !== "fr"}
        >
          {aboutCopy.paragraphs.fr.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <ResponsivePicture
        alt={aboutImage.alt[lang]}
        className="mb-[4px] block h-auto w-full pt-[4px]"
        src={aboutImage.image}
        preload
      />
      <p
        lang="en"
        className={`m-0 max-w-[75ch] ${lang === "en" ? "" : "hidden"}`}
        hidden={lang !== "en"}
      >
        {aboutImage.credit.en}
      </p>
      <p
        lang="fr"
        className={`m-0 max-w-[75ch] ${lang === "fr" ? "" : "hidden"}`}
        hidden={lang !== "fr"}
      >
        {aboutImage.credit.fr}
      </p>
    </>
  );
}

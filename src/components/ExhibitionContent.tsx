"use client";

import { ResponsivePicture } from "@/components/ResponsivePicture";
import { exhibitionSections } from "@/data/content";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CONTENT_COLUMN_SIZES,
  IMAGE_QUALITY_DESKTOP,
  IMAGE_QUALITY_MOBILE,
} from "@/lib/image-presets";

type ExhibitionSection = (typeof exhibitionSections)[number];
type ExhibitionImage = ExhibitionSection["images"][number];
type ExhibitionCaption = Extract<ExhibitionImage, { caption: unknown }>["caption"];

const exhibitionItemContentClassName = "max-w-[75ch] space-y-5";

function ExhibitionDivider() {
  return (
    <hr
      className="m-0 w-full border-0 border-t border-black"
      aria-hidden
    />
  );
}

function SectionDetails({ section }: { section: ExhibitionSection }) {
  const { lang } = useLanguage();
  const curator = "curator" in section ? section.curator : undefined;

  return (
    <>
      <div
        lang="en"
        className={lang === "en" ? "space-y-5" : "hidden"}
        hidden={lang !== "en"}
      >
        <p className="m-0">{section.introduction.en}</p>
        {curator ? <p className="m-0">{curator.en}</p> : null}
      </div>
      <div
        lang="fr"
        className={lang === "fr" ? "space-y-5" : "hidden"}
        hidden={lang !== "fr"}
      >
        <p className="m-0">{section.introduction.fr}</p>
        {curator ? <p className="m-0">{curator.fr}</p> : null}
      </div>
    </>
  );
}

function ItemCaption({ caption }: { caption: ExhibitionCaption }) {
  const { lang } = useLanguage();

  return (
    <>
      <p
        lang="en"
        className={`m-0 max-w-[75ch] ${lang === "en" ? "" : "hidden"}`}
        hidden={lang !== "en"}
      >
        {caption.en.before}
        <em>{caption.en.emphasis}</em>
        {"middle" in caption.en ? caption.en.middle : null}
        {"emphasis2" in caption.en ? <em>{caption.en.emphasis2}</em> : null}
        {caption.en.after}
      </p>
      <p
        lang="fr"
        className={`m-0 max-w-[75ch] ${lang === "fr" ? "" : "hidden"}`}
        hidden={lang !== "fr"}
      >
        {caption.fr.before}
        <em>{caption.fr.emphasis}</em>
        {"middle" in caption.fr ? caption.fr.middle : null}
        {"emphasis2" in caption.fr ? <em>{caption.fr.emphasis2}</em> : null}
        {caption.fr.after}
      </p>
    </>
  );
}

export function ExhibitionContent() {
  const { lang } = useLanguage();

  return (
    <div className="flex flex-col gap-6">
      {exhibitionSections.map((section) => (
        <section key={section.title.en} className="space-y-5">
          <div>
            <ExhibitionDivider />
            <div className={exhibitionItemContentClassName}>
              <p className="m-0">{section.title[lang]}</p>
              <SectionDetails section={section} />
            </div>
          </div>
          <div className="flex flex-col gap-[24px]">
            {section.images.map((item, index) => (
              <figure key={item.image} className="m-0">
                <ResponsivePicture
                  alt={item.alt[lang]}
                  className={
                    "caption" in item ? "mb-[4px] block w-full" : "block w-full"
                  }
                  preload={
                    section === exhibitionSections[0] && index === 0
                  }
                  mobile={{
                    src: item.image,
                    width: item.width,
                    height: item.height,
                    quality: IMAGE_QUALITY_MOBILE,
                    sizes: CONTENT_COLUMN_SIZES,
                  }}
                  desktop={{
                    src: item.image,
                    width: item.width,
                    height: item.height,
                    quality: IMAGE_QUALITY_DESKTOP,
                    sizes: CONTENT_COLUMN_SIZES,
                  }}
                />
                {"caption" in item ? (
                  <figcaption className="m-0">
                    <ItemCaption caption={item.caption} />
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

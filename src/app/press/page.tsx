import type { Metadata } from "next";
import { ImagePreload } from "@/components/ImagePreload";
import { JsonLd } from "@/components/JsonLd";
import { PressItem } from "@/components/PressItem";
import { pressItems } from "@/data/content";
import { PRESS_IMAGE_SIZES } from "@/lib/image-presets";
import { pageDescriptions, siteConfig } from "@/lib/site";
import { pressPicture } from "@/lib/sized-image";
import { pressJsonLd } from "@/lib/structured-data";

const title = `${siteConfig.name} — Press`;

export const metadata: Metadata = {
  title: "Press",
  description: pageDescriptions.press,
  alternates: {
    canonical: "/press",
  },
  openGraph: {
    title,
    description: pageDescriptions.press,
    url: "/press",
    type: "website",
  },
  twitter: {
    title,
    description: pageDescriptions.press,
  },
};

export default function PressPage() {
  const pressImage = pressItems.find((item) => item.type === "link");
  const pressPreload = pressImage ? pressPicture(pressImage.image) : null;

  return (
    <main className="pb-[20px] text-pretty">
      {pressPreload ? (
        <ImagePreload picture={pressPreload} sizes={PRESS_IMAGE_SIZES} />
      ) : null}
      <JsonLd data={pressJsonLd()} />
      <h1 className="sr-only">{title}</h1>
      <ul className="m-0 flex list-none flex-col gap-6 p-0">
        {pressItems.map((item) => {
          const key = item.type === "link" ? item.url : item.quoteEn;
          return <PressItem key={key} item={item} />;
        })}
      </ul>
    </main>
  );
}

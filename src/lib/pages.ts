import {
  aboutImage,
  exhibitionSections,
  homeImage,
  pressItems,
  recentWorks,
} from "@/data/content";
import {
  CONTENT_COLUMN_SIZES,
  HOME_IMAGE_SIZES,
  PRESS_IMAGE_SIZES,
} from "@/lib/image-presets";
import { siteConfig } from "@/lib/site";
import {
  galleryPicture,
  pressPicture,
  type PictureSources,
} from "@/lib/sized-image";

export type LeadImage = {
  picture: PictureSources;
  sizes: string;
  media?: string;
};

const column = (src: string): LeadImage => ({
  picture: galleryPicture(src),
  sizes: CONTENT_COLUMN_SIZES,
});

const home = (src: string, media: string): LeadImage => ({
  picture: galleryPicture(src),
  sizes: HOME_IMAGE_SIZES,
  media,
});

const pressLink = pressItems.find((item) => item.type === "link");

/** Title and first visible images of every page the menu can switch to. */
export const pages = {
  "/": {
    title: siteConfig.name,
    images: [
      home(homeImage.mobile.image, "(max-width: 47.99rem)"),
      home(homeImage.desktop.image, "(min-width: 48rem)"),
    ],
  },
  "/works": {
    title: `${siteConfig.name} — Recent Works`,
    images: recentWorks.slice(0, 2).map((work) => column(work.image)),
  },
  "/exhibitions": {
    title: `${siteConfig.name} — Exhibition Views`,
    images: exhibitionSections[0].images
      .slice(0, 2)
      .map((item) => column(item.image)),
  },
  "/about": {
    title: `${siteConfig.name} — About`,
    images: [column(aboutImage.image)],
  },
  "/press": {
    title: `${siteConfig.name} — Press`,
    images: pressLink
      ? [{ picture: pressPicture(pressLink.image), sizes: PRESS_IMAGE_SIZES }]
      : [],
  },
  "/contact": {
    title: `${siteConfig.name} — Contact`,
    images: [],
  },
} satisfies Record<string, { title: string; images: LeadImage[] }>;

export type PagePath = keyof typeof pages;

export function isPagePath(path: string): path is PagePath {
  return Object.hasOwn(pages, path);
}

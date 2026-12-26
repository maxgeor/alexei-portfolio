import { exhibitionSections, homeImage } from "@/data/content";
import { galleryPicture, type PictureSources } from "@/lib/sized-image";

export function homeHeroPreloadLinks(): {
  mobile: PictureSources;
  desktop: PictureSources;
} {
  return {
    mobile: galleryPicture(homeImage.mobile.image),
    desktop: galleryPicture(homeImage.desktop.image),
  };
}

export function exhibitionPreloadLinks(): PictureSources {
  return galleryPicture(exhibitionSections[0].images[0].image);
}

export function worksPreloadLinks(src: string): PictureSources {
  return galleryPicture(src);
}

export function aboutPreloadLinks(src: string): PictureSources {
  return galleryPicture(src);
}

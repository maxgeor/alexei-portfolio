import { sizedImages, type SizedVariant } from "@/data/sized-images";

export type PictureSources = {
  src: string;
  srcSet: string;
  /** Smaller AVIF version, for browsers that support it. */
  avifSrcSet?: string;
  width: number;
  height: number;
};

function srcSetFrom(variants: readonly SizedVariant[]) {
  return variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ");
}

function pictureFrom(
  variants: readonly SizedVariant[] | undefined,
  src: string,
): PictureSources {
  if (!variants || variants.length === 0) {
    throw new Error(`Missing sized image for ${src}`);
  }

  const largest = variants[variants.length - 1];
  return {
    src: variants[0].src,
    srcSet: srcSetFrom(variants),
    width: largest.width,
    height: largest.height,
  };
}

export function galleryPicture(src: string): PictureSources {
  const avif = sizedImages[src]?.galleryAvif;
  return {
    ...pictureFrom(sizedImages[src]?.gallery, src),
    avifSrcSet: avif && srcSetFrom(avif),
  };
}

export function lightboxPicture(src: string): PictureSources {
  return pictureFrom(sizedImages[src]?.lightbox, src);
}

export function pressPicture(src: string): PictureSources {
  return pictureFrom(sizedImages[src]?.press, src);
}

export function thumbPicture(src: string): SizedVariant {
  const thumb = sizedImages[src]?.thumb;
  if (!thumb) {
    throw new Error(`Missing thumbnail for ${src}`);
  }
  return thumb;
}

export function preloadPicture(picture: PictureSources, sizes: string) {
  const image = new window.Image();
  image.sizes = sizes;
  image.srcset = picture.srcSet;
  image.src = picture.src;
}

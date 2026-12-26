import { sizedImages, type SizedVariant } from "@/data/sized-images";

export type PictureSources = {
  src: string;
  srcSet: string;
  avif: string;
  avifSrcSet: string;
  width: number;
  height: number;
};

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
    srcSet: variants
      .map((variant) => `${variant.src} ${variant.width}w`)
      .join(", "),
    avif: variants[0].avif,
    avifSrcSet: variants
      .map((variant) => `${variant.avif} ${variant.width}w`)
      .join(", "),
    width: largest.width,
    height: largest.height,
  };
}

export function galleryPicture(src: string): PictureSources {
  return pictureFrom(sizedImages[src]?.gallery, src);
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

const AVIF_PROBE =
  "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAEAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=";

let avifSupport: Promise<boolean> | null = null;

export function browserSupportsAvif(): Promise<boolean> {
  if (!avifSupport) {
    avifSupport = new Promise((resolve) => {
      const image = new window.Image();
      image.onload = () => resolve(image.width > 0);
      image.onerror = () => resolve(false);
      image.src = AVIF_PROBE;
    });
  }
  return avifSupport;
}

export function preloadPicture(picture: PictureSources, sizes: string) {
  void browserSupportsAvif().then((supportsAvif) => {
    const image = new window.Image();
    image.sizes = sizes;
    if (supportsAvif) {
      image.srcset = picture.avifSrcSet;
      image.src = picture.avif;
    } else {
      image.srcset = picture.srcSet;
      image.src = picture.src;
    }
  });
}

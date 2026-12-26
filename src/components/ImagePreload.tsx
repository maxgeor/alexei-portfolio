import type { PictureSources } from "@/lib/sized-image";

type ImagePreloadProps = {
  picture: PictureSources;
  sizes: string;
  media?: string;
};

export function ImagePreload({ picture, sizes, media }: ImagePreloadProps) {
  return (
    <link
      rel="preload"
      as="image"
      type="image/avif"
      href={picture.avif}
      imageSrcSet={picture.avifSrcSet}
      imageSizes={sizes}
      media={media}
      fetchPriority="high"
    />
  );
}

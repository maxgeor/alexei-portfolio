import { CONTENT_COLUMN_SIZES, DESKTOP_BREAKPOINT } from "@/lib/image-presets";
import { galleryPicture } from "@/lib/sized-image";

type ResponsivePictureProps = {
  alt: string;
  className?: string;
  src: string;
  desktopSrc?: string;
  preload?: boolean;
  eager?: boolean;
};

export function ResponsivePicture({
  alt,
  className,
  src,
  desktopSrc,
  preload = false,
  eager = false,
}: ResponsivePictureProps) {
  const mobile = galleryPicture(src);
  const desktop = galleryPicture(desktopSrc ?? src);
  const loadImmediately = preload || eager;

  return (
    <picture>
      {desktopSrc ? (
        <>
          <source
            media={`(min-width: ${DESKTOP_BREAKPOINT})`}
            type="image/avif"
            srcSet={desktop.avifSrcSet}
            sizes={CONTENT_COLUMN_SIZES}
          />
          <source
            media={`(min-width: ${DESKTOP_BREAKPOINT})`}
            type="image/webp"
            srcSet={desktop.srcSet}
            sizes={CONTENT_COLUMN_SIZES}
          />
        </>
      ) : null}
      <source type="image/avif" srcSet={mobile.avifSrcSet} sizes={CONTENT_COLUMN_SIZES} />
      <img
        src={mobile.src}
        srcSet={desktopSrc ? mobile.srcSet : desktop.srcSet}
        sizes={CONTENT_COLUMN_SIZES}
        width={mobile.width}
        height={mobile.height}
        alt={alt}
        className={className}
        loading={loadImmediately ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

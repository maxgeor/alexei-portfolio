import { CONTENT_COLUMN_SIZES, DESKTOP_BREAKPOINT } from "@/lib/image-presets";
import { galleryPicture } from "@/lib/sized-image";

type ResponsivePictureProps = {
  alt: string;
  className?: string;
  src: string;
  desktopSrc?: string;
  sizes?: string;
  preload?: boolean;
  eager?: boolean;
};

export function ResponsivePicture({
  alt,
  className,
  src,
  desktopSrc,
  sizes = CONTENT_COLUMN_SIZES,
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
          {desktop.avifSrcSet ? (
            <source
              media={`(min-width: ${DESKTOP_BREAKPOINT})`}
              type="image/avif"
              srcSet={desktop.avifSrcSet}
              sizes={sizes}
            />
          ) : null}
          <source
            media={`(min-width: ${DESKTOP_BREAKPOINT})`}
            srcSet={desktop.srcSet}
            sizes={sizes}
          />
        </>
      ) : null}
      {mobile.avifSrcSet ? (
        <source type="image/avif" srcSet={mobile.avifSrcSet} sizes={sizes} />
      ) : null}
      <img
        src={mobile.src}
        srcSet={desktopSrc ? mobile.srcSet : desktop.srcSet}
        sizes={sizes}
        width={mobile.width}
        height={mobile.height}
        alt={alt}
        className={className}
        loading={loadImmediately ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        decoding={loadImmediately ? "sync" : "async"}
      />
    </picture>
  );
}

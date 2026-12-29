import { pages, type LeadImage, type PagePath } from "@/lib/pages";

/** Loads the current page's first image right away. */
export function LeadImagePreload({ path }: { path: PagePath }) {
  const images: LeadImage[] = pages[path].images;

  return images
    .filter((image, index) => index === 0 || image.media)
    .map((image) => (
      <link
        key={image.picture.src}
        rel="preload"
        as="image"
        type={image.picture.avifSrcSet ? "image/avif" : undefined}
        // With AVIF, no plain `href`, which would point at the WebP file.
        href={image.picture.avifSrcSet ? undefined : image.picture.src}
        imageSrcSet={image.picture.avifSrcSet ?? image.picture.srcSet}
        imageSizes={image.sizes}
        media={image.media}
        fetchPriority="high"
      />
    ));
}

/**
 * Once the current page's own image is in, loads the first images of the other
 * pages so they are ready before anyone picks one from the menu. This is an
 * inline script so that it doesn't wait for React, and it has to come after the
 * page's `<main>`.
 */
export function OtherPagesPreload({ current }: { current: PagePath }) {
  const others = (Object.keys(pages) as PagePath[])
    .filter((path) => path !== current)
    .flatMap((path) =>
      pages[path].images.map((image: LeadImage, index) => ({
        src: image.picture.src,
        srcset: image.picture.srcSet,
        avif: image.picture.avifSrcSet,
        sizes: image.sizes,
        media: image.media,
        // Second images are usually below the fold, so they go last.
        rank: image.media ? 0 : index,
      })),
    )
    .sort((a, b) => a.rank - b.rank)
    .map(({ src, srcset, avif, sizes, media }) => ({
      src,
      srcset,
      avif,
      sizes,
      media,
    }));

  const script = `(function(list){
var lead=document.querySelector("main img");
function load(){window.__pageImages=list.filter(function(i){return !i.media||matchMedia(i.media).matches}).map(function(i){var m=new Image();if(i.avif){var p=document.createElement("picture"),s=document.createElement("source");s.type="image/avif";s.sizes=i.sizes;s.srcset=i.avif;p.append(s,m)}m.fetchPriority="low";m.sizes=i.sizes;m.srcset=i.srcset;m.src=i.src;return m})}
if(!lead||lead.complete)load();else{lead.addEventListener("load",load,{once:true});lead.addEventListener("error",load,{once:true})}
})(${JSON.stringify(others).replace(/</g, "\\u003c")})`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

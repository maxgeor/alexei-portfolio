#!/usr/bin/env python3
"""Write screen-sized AVIF and WebP versions of the site images."""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageOps

try:
    import pillow_avif  # noqa: F401
except ImportError as error:
    raise SystemExit(
        "Install pillow-avif-plugin before generating images: pip install pillow-avif-plugin"
    ) from error

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUT = PUBLIC / "sized"
MANIFEST = ROOT / "src" / "data" / "sized-images.ts"

# Widths follow the pixels phones and desktops actually paint:
# 480 covers a 1x phone, 828 a 2x phone or 1x desktop column,
# 1080 a 3x phone, 1536 a 2x desktop column.
GALLERY_WIDTHS = (480, 640, 828, 1080, 1280, 1536)
# Tall installation photo. 1280 is enough for a 2x desktop column and stays small as AVIF.
GALLERY_WIDTH_OVERRIDES = {
    "/works/exhibition-img-2901.jpg": (480, 640, 828, 1080, 1280),
}
LIGHTBOX_LONG_EDGES = (828, 1280, 2048)
PRESS_WIDTHS = (320, 480, 640, 828)
THUMB_WIDTH = 144
AVIF_QUALITY = 50
WEBP_QUALITY = 70

GALLERY_SOURCES = [
    "/home/hero.jpg",
    "/works/IMG_2321.jpg",
    "/works/01.AKL.png",
    "/works/04.AKL.png",
    "/works/untitled-magenta-2026.jpg",
    "/works/untitled-umber-paper-2026.jpg",
    "/works/untitled-plum-grid-2026.jpg",
    "/works/untitled-canvas-2026.jpg",
    "/works/IMG_2083.png",
    "/works/02.AKL.png",
    "/works/IMG_9265.png",
    "/works/copper.png",
    "/works/untitled-2026.png",
    "/works/untitled-grid-2026.png",
    "/works/03.AKL.png",
    "/works/DSCF3867.png",
    "/works/IMG_7396.jpg",
    "/works/about-studio.jpg",
    "/works/exhibition-installation.jpeg",
    "/works/exhibition-img-2901.jpg",
    "/works/exhibition.jpg",
]

LIGHTBOX_SOURCES = [
    "/works/01.AKL.png",
    "/works/04.AKL.png",
    "/works/untitled-magenta-2026-full.jpg",
    "/works/untitled-umber-paper-2026-full.jpg",
    "/works/untitled-plum-grid-2026-full.jpg",
    "/works/untitled-canvas-2026-full.jpg",
    "/works/IMG_2083.png",
    "/works/02.AKL.png",
    "/works/IMG_9265.png",
    "/works/copper.png",
    "/works/untitled-2026.png",
    "/works/untitled-grid-2026.png",
    "/works/03.AKL.png",
    "/works/DSCF3867.png",
    "/works/IMG_7396.jpg",
]

PRESS_SOURCES = [
    "/press/niche-there-will-be-blood.jpg",
]

THUMB_SOURCES = [
    "/works/01.AKL.png",
    "/works/04.AKL.png",
    "/works/untitled-magenta-2026.jpg",
    "/works/untitled-umber-paper-2026.jpg",
    "/works/untitled-plum-grid-2026.jpg",
    "/works/untitled-canvas-2026.jpg",
    "/works/IMG_2083.png",
    "/works/02.AKL.png",
    "/works/IMG_9265.png",
    "/works/copper.png",
    "/works/untitled-2026.png",
    "/works/untitled-grid-2026.png",
    "/works/03.AKL.png",
    "/works/DSCF3867.png",
    "/works/IMG_7396.jpg",
]


def open_image(src: str) -> Image.Image:
    path = PUBLIC / src.lstrip("/")
    image = ImageOps.exif_transpose(Image.open(path))
    if image.mode not in ("RGB", "RGBA"):
        image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
    if image.mode == "RGBA":
        background = Image.new("RGB", image.size, (255, 255, 255))
        background.paste(image, mask=image.getchannel("A"))
        image = background
    elif image.mode != "RGB":
        image = image.convert("RGB")
    return image


def save_variants(image: Image.Image, dest_stem: Path) -> tuple[Path, Path]:
    dest_stem.parent.mkdir(parents=True, exist_ok=True)
    webp = Path(str(dest_stem) + ".webp")
    avif = Path(str(dest_stem) + ".avif")
    image.save(webp, "WEBP", quality=WEBP_QUALITY, method=6)
    image.save(avif, "AVIF", quality=AVIF_QUALITY, speed=6)
    return webp, avif


def resize_width(image: Image.Image, width: int) -> Image.Image:
    if image.width <= width:
        return image.copy()
    height = round(image.height * (width / image.width))
    return image.resize((width, height), Image.Resampling.LANCZOS)


def resize_long_edge(image: Image.Image, long_edge: int) -> Image.Image:
    current = max(image.width, image.height)
    if current <= long_edge:
        return image.copy()
    scale = long_edge / current
    size = (round(image.width * scale), round(image.height * scale))
    return image.resize(size, Image.Resampling.LANCZOS)


def stem_for(src: str) -> str:
    return src.lstrip("/").rsplit(".", 1)[0]


def write_variants(
    src: str,
    kind: str,
    targets: tuple[int, ...],
    mode: str,
) -> list[dict[str, int | str]]:
    image = open_image(src)
    variants: list[dict[str, int | str]] = []
    seen: set[tuple[int, int]] = set()

    for target in targets:
        resized = (
            resize_width(image, target)
            if mode == "width"
            else resize_long_edge(image, target)
        )
        key = (resized.width, resized.height)
        if key in seen:
            continue
        seen.add(key)
        rel = f"/sized/{stem_for(src)}-{kind}-{target}"
        webp, avif = save_variants(resized, PUBLIC / rel.lstrip("/"))
        variants.append(
            {
                "src": "/" + str(webp.relative_to(PUBLIC)),
                "avif": "/" + str(avif.relative_to(PUBLIC)),
                "width": resized.width,
                "height": resized.height,
            }
        )

    return variants


def main() -> None:
    if OUT.exists():
        for path in OUT.rglob("*"):
            if path.is_file():
                path.unlink()

    manifest: dict[str, dict[str, object]] = {}

    def entry(src: str) -> dict[str, object]:
        return manifest.setdefault(src, {})

    for src in GALLERY_SOURCES:
        widths = GALLERY_WIDTH_OVERRIDES.get(src, GALLERY_WIDTHS)
        entry(src)["gallery"] = write_variants(src, "gallery", widths, "width")
        print(f"gallery {src}", flush=True)

    for src in LIGHTBOX_SOURCES:
        entry(src)["lightbox"] = write_variants(
            src, "lightbox", LIGHTBOX_LONG_EDGES, "long-edge"
        )
        print(f"lightbox {src}", flush=True)

    for src in PRESS_SOURCES:
        entry(src)["press"] = write_variants(src, "press", PRESS_WIDTHS, "width")
        print(f"press {src}", flush=True)

    for src in THUMB_SOURCES:
        thumbs = write_variants(src, "thumb", (THUMB_WIDTH,), "width")
        entry(src)["thumb"] = thumbs[0]

    MANIFEST.write_text(
        "export type SizedVariant = {\n"
        "  src: string;\n"
        "  avif: string;\n"
        "  width: number;\n"
        "  height: number;\n"
        "};\n\n"
        "export type SizedImage = {\n"
        "  gallery?: readonly SizedVariant[];\n"
        "  lightbox?: readonly SizedVariant[];\n"
        "  press?: readonly SizedVariant[];\n"
        "  thumb?: SizedVariant;\n"
        "};\n\n"
        "export const sizedImages: Record<string, SizedImage> = "
        + json.dumps(manifest, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    files = list(OUT.rglob("*"))
    files = [path for path in files if path.is_file()]
    total = sum(path.stat().st_size for path in files)
    print(f"wrote {len(files)} files, {total / 1024 / 1024:.1f} MB")


if __name__ == "__main__":
    main()

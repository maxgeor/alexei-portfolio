#!/usr/bin/env python3
"""Write screen-sized WebP versions of the site images and a lookup module."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUT = PUBLIC / "sized"
MANIFEST = ROOT / "src" / "data" / "sized-images.ts"

PHONE_WIDTH = 1080  # Fits a 3x phone.
GALLERY_WIDTHS = (768, PHONE_WIDTH, 1280, 1536)
# This portrait installation photo is much taller than the column, and the
# 1536px file is slow to load. Cap it at 1024px.
GALLERY_WIDTH_OVERRIDES = {
    "/works/exhibition-img-2901.jpg": (768, 1024),
}
LIGHTBOX_LONG_EDGES = (1280, 2048)
PRESS_WIDTHS = (320, 640)
THUMB_WIDTH = 144
WEBP_QUALITY = 85
# Matches WebP 85 on these photos. Lower settings smear the paint texture.
AVIF_QUALITY = 70

# The home images are the largest thing on a first visit, so they get AVIF too.
AVIF_GALLERY_SOURCES = {"/home/hero.jpg", "/works/IMG_2321.jpg"}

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
    return image


def save_webp(image: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "WEBP", quality=WEBP_QUALITY, method=6)


def save_avif(image: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "AVIF", quality=AVIF_QUALITY, speed=4)


def versioned(rel: str) -> str:
    """Add a content hash, so browsers can cache the file forever."""
    digest = hashlib.sha256((PUBLIC / rel.lstrip("/")).read_bytes()).hexdigest()
    return f"{rel}?v={digest[:8]}"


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
    extension: str = "webp",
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
        if target == PHONE_WIDTH and resized.width < target:
            # The source is smaller than this; the next size up already covers it.
            continue
        key = (resized.width, resized.height)
        if key in seen:
            continue
        seen.add(key)
        rel = f"/sized/{stem_for(src)}-{kind}-{target}.{extension}"
        save = save_avif if extension == "avif" else save_webp
        save(resized, PUBLIC / rel.lstrip("/"))
        variants.append(
            {
                "src": versioned(rel),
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
        if src in AVIF_GALLERY_SOURCES:
            entry(src)["galleryAvif"] = write_variants(
                src, "gallery", widths, "width", "avif"
            )

    for src in LIGHTBOX_SOURCES:
        entry(src)["lightbox"] = write_variants(
            src, "lightbox", LIGHTBOX_LONG_EDGES, "long-edge"
        )

    for src in PRESS_SOURCES:
        entry(src)["press"] = write_variants(src, "press", PRESS_WIDTHS, "width")

    for src in THUMB_SOURCES:
        thumbs = write_variants(src, "thumb", (THUMB_WIDTH,), "width")
        entry(src)["thumb"] = thumbs[0]

    MANIFEST.write_text(
        "export type SizedVariant = {\n"
        "  src: string;\n"
        "  width: number;\n"
        "  height: number;\n"
        "};\n\n"
        "export type SizedImage = {\n"
        "  gallery?: readonly SizedVariant[];\n"
        "  galleryAvif?: readonly SizedVariant[];\n"
        "  lightbox?: readonly SizedVariant[];\n"
        "  press?: readonly SizedVariant[];\n"
        "  thumb?: SizedVariant;\n"
        "};\n\n"
        "export const sizedImages: Record<string, SizedImage> = "
        + json.dumps(manifest, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    files = [path for path in OUT.rglob("*") if path.is_file()]
    total = sum(path.stat().st_size for path in files)
    print(f"wrote {len(files)} files, {total / 1024 / 1024:.1f} MB")


if __name__ == "__main__":
    main()

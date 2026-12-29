/** Matches the image column inside `.site-shell` (`--site-max` 48rem, `--page-pad` 20px). */
export const CONTENT_COLUMN_SIZES =
  "(max-width: 48rem) calc(100vw - 40px), 728px";

/**
 * The home image is also capped at `100dvh - 8rem` tall. It is 3:4, so its width
 * is at most 75% of that.
 */
export const HOME_IMAGE_SIZES =
  "(max-width: 48rem) min(100vw - 40px, 75vh - 6rem), min(728px, 75vh - 6rem)";

export const PRESS_IMAGE_SIZES = "(max-width: 48rem) 33ch, 33ch";

export const LIGHTBOX_SIZES = "100vmin";

export const DESKTOP_BREAKPOINT = "48rem";

/** Slow architectural easing — no springs, no bounce. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const cn = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");

/**
 * Column count for a gallery of one wide cover plus `details` smaller crops, so the last
 * row is never a lone orphan: four details sit in a 2×2, everything else in threes.
 */
export const galleryCols = (details: number): 2 | 3 => (details === 4 ? 2 : 3);

/** A swipe past this much travel, or this fast a flick, dismisses a drawer. */
export const SWIPE_DISMISS = { distance: 120, velocity: 500 } as const;

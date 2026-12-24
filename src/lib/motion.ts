/** Slow architectural easing — no springs, no bounce. */
export const ease = [0.22, 1, 0.36, 1] as const;

/** A swipe past this much travel, or this fast a flick, dismisses a drawer. */
export const SWIPE_DISMISS = { distance: 120, velocity: 500 } as const;

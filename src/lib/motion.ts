/** Slow architectural easing — no springs, no bounce. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const cn = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");

/**
 * Shared viewport settings for scroll-reveal animations.
 * The positive bottom margin starts each reveal ~160px before the element
 * scrolls into view, so content is already visible when it arrives instead
 * of the user seeing an empty gap while it fades in.
 */
export const REVEAL_VIEWPORT = {
  once: true,
  margin: "0px 0px 160px 0px",
} as const;

/**
 * Everything brand-specific in this site lives here and in the one brand CSS import in
 * src/app/layout.tsx. To make a new brand site from this template, change both.
 */
export const brand = {
  /** Must match a brand in the design system's tokens/themes.config.json. */
  name: 'ocean',
  siteName: 'Ocean',
  description: 'Ocean brand site, built on the MDS design system.',
} as const;

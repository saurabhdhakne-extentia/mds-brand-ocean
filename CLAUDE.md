@AGENTS.md

# Ocean brand site

Next.js site for the **ocean** brand of the MDS design system, and the template for other brand sites.
The design system lives in [saurabhdhakne-extentia/MDS-e-commerce](https://github.com/saurabhdhakne-extentia/MDS-e-commerce); its packages come from GitHub Packages.

## Rules

1. **Style only with design-system token variables** (`var(--…)` from `@saurabhdhakne-extentia/tokens`). Never hex or other literal colours, never raw sizes (`px`, `rem`, …). Stylelint and `test/token-usage.test.ts` enforce this. If a value has no token, raise it with design instead of hard-coding it.
2. **Use `@saurabhdhakne-extentia/ui` components before writing new ones.** If a component is missing or wrong, fix it in the design system, not here.
3. **Brand-specific values live only in `src/brand.config.ts` and the brand CSS import in `src/app/layout.tsx`.** Nothing else in the code names the brand.
4. **Never commit tokens or secrets** (`.env*`, npm auth tokens). The GitHub Packages token belongs in `~/.npmrc`, never this repo's `.npmrc`.

Commands: `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`.

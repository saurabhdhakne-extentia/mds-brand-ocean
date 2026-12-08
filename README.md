# MDS brand site: Ocean

Next.js site for the **ocean** brand, built on the [MDS design system](https://github.com/saurabhdhakne-extentia/MDS-e-commerce) ([Storybook](https://saurabhdhakne-extentia.github.io/MDS-e-commerce/)). It is also the template for new brand sites.

## Setup

Requires Node 24+.

1. Create a GitHub **classic** personal access token with the `read:packages` scope. GitHub Packages needs a token even for public packages.
2. Add it to your **user** `~/.npmrc` (never this repo's):
   ```
   //npm.pkg.github.com/:_authToken=YOUR_TOKEN
   ```
3. Install and run:
   ```sh
   corepack enable pnpm
   pnpm install
   pnpm dev            # http://localhost:3000
   ```

| Script | What it does |
| --- | --- |
| `pnpm dev` / `pnpm build` / `pnpm start` | Next.js |
| `pnpm lint` | ESLint + Stylelint (token variables only) |
| `pnpm typecheck` | TypeScript |
| `pnpm test` | Checks every CSS variable used is a real design token |

## How theming works

- `src/app/layout.tsx` imports `@saurabhdhakne-extentia/tokens/css/ocean.css` (Core + ocean brand + light and dark modes + responsive sizes) and `@saurabhdhakne-extentia/ui/styles.css`.
- A tiny script in `<head>` sets `data-theme="light" | "dark"` on `<html>` before first paint: the saved choice, otherwise the OS preference. No flash, and pages stay static.
- The theme toggle switches `data-theme` and saves the choice in `localStorage`.
- Styles use only token variables, so changing brand or mode never needs a code change.

## Design-system updates

Dependabot checks GitHub Packages daily and opens one PR when the design system releases a new version. It needs the Dependabot secret `PACKAGES_READ_TOKEN` (a `read:packages` token).

## Create a new brand site from this template

1. **Use this template** on GitHub to create `mds-brand-<brand>`.
2. In `src/brand.config.ts`, set `name`, `siteName` and `description`. `name` must match a brand in the design system's `tokens/themes.config.json`.
3. In `src/app/layout.tsx`, change the import to `@saurabhdhakne-extentia/tokens/css/<brand>.css`.
4. Add the `PACKAGES_READ_TOKEN` Dependabot secret, and give the new repo **Read** access in each package's settings (Manage Actions access).

# BEAM Community Website

[![Build](https://github.com/beam-community/beam-community.org/actions/workflows/build.yml/badge.svg)](https://github.com/beam-community/beam-community.org/actions/workflows/build.yml)

The official website for [BEAM Community](https://beam-community.org), a collection of open source projects for the Elixir and Erlang ecosystem.

## Technology Stack

- [Astro](https://astro.build) - Static site generator
- [Tailwind CSS](https://tailwindcss.com) v4 - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org) - Type-safe JavaScript
- [astro-icon](https://github.com/natemoo-re/astro-icon) - Inline SVG icons

## Design system

Styles come from the BEAM Community design system:

- `src/styles/tokens.json` is the token export (colors for light and dark, type, spacing, radius, shadow).
  Run `pnpm tokens` after changing it to regenerate `tokens.css` (CSS variables and `.type-*` classes)
  and `theme.css` (the Tailwind `@theme` mapping, so utilities like `bg-canvas` resolve to tokens).
- `src/styles/components.css` is the design system's component stylesheet (`bc-*` classes), copied verbatim.
  Site-only additions go in `src/styles/site.css`.
- Fonts (Bricolage Grotesque, Figtree, JetBrains Mono) are self-hosted from `public/fonts/`.
- The theme switches on `data-theme` on `<html>`. Use Tailwind for layout; colors and type come from tokens.

## Development

```bash
mise install
pnpm install
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321) to see the site.

## Building

```bash
pnpm build
```

Static output is generated in the `dist/` directory.

## Data

Project data is fetched from the GitHub API at build time. Set a `GITHUB_TOKEN` environment variable for higher rate limits. If the API is unreachable, the build falls back to static data in `src/lib/constants.ts`.

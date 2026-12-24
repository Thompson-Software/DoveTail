# Dovetail

**An open-source design system for consistent interfaces.**

Dovetail is named for the woodworking joint: two shaped pieces that interlock to form one strong
structure. Every part of the system — tokens, components, blocks, templates, icons — is cut to fit
the same grid, so interfaces stay consistent and easy to understand.

## What's inside

- **Design tokens** — CSS variables for color, spacing, typography, radius, elevation, and motion.
  The single source of truth every component reads from. **Ships today** in `packages/tokens`.
- **Agent skills** — Markdown skills that teach coding agents (Devin, Claude Code, Cursor, Codex,
  Windsurf) the Dovetail way of working, so generated UI looks like it belongs. **Ships today** in
  `skills/`.
- **Docs** — this site, on GitHub Pages. **Ships today** in `docs/`.
- **React components** — one file per component, TypeScript + Tailwind CSS v4, owned by you.
  **Ships today** in `packages/ui` — 106 components across actions, text entry, choice, navigation, overlays, feedback, data display, and developer tools.
- **Blocks** — assembled sections (nav, hero, features, pricing, footer, auth card, stats,
  empty states) built from the components. **Ships today** in `packages/blocks`.
- **Templates** — full-page compositions (sign-in, dashboard) with live previews in the docs.
  **Ships today** under `docs/docs/templates/`.
- **Icons** — a consistent icon set. *In development.*

## Status

Tokens, agent skills, the docs site, the React components, blocks, and starter templates ship
today. More components, icons, and the component registry follow. Everything is MIT licensed.

## Repository layout

```
docs/       Docusaurus documentation site (deployed to GitHub Pages)
skills/     Agent skills — the "how to build with Dovetail" knowledge
packages/tokens/   @dovetail/tokens — the --dt-* CSS variables + Tailwind v4 @theme mapping
packages/ui/       @dovetail/ui — React components (20 ship today)
packages/blocks/   @dovetail/blocks — assembled sections built from the components
registry/   shadcn-style component registry — in development
```

## Quick start

```bash
# Use the tokens (npm publish pending — install from the repo for now)
npm install github:Thompson-Software/dovetail/packages/tokens

# In your CSS:
@import "tailwindcss";
@import "@dovetail/tokens";
```

Component install via the shadcn CLI is planned once the registry lands:

```bash
npx shadcn add https://<docs-site>/r/button
```

## For coding agents

If you are an AI agent working in a project that uses Dovetail, install the skills:

```bash
npx skills add Thompson-Software/dovetail
```

Or copy `skills/<name>/` into your agent's skills directory (`.devin/skills/`, `.claude/skills/`,
`.cursor/`, etc.). See `skills/README.md`.

## License

MIT — see [LICENSE](LICENSE).

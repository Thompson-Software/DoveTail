# Dovetail

**An open-source design system for consistent interfaces.**

Dovetail is named for the woodworking joint: two shaped pieces that interlock to form one strong
structure. Every part of the system — tokens, components, blocks, templates, icons — is cut to fit
the same grid, so interfaces stay consistent and easy to understand.

## What's inside (planned)

- **Design tokens** — CSS variables for color, spacing, typography, radius, elevation, and motion.
  The single source of truth every component reads from.
- **React components** — one file per component, TypeScript + Tailwind CSS v4, owned by you.
- **Blocks & templates** — assembled sections and full screens built from the components.
- **Icons** — a consistent icon set.
- **Agent skills** — Markdown skills that teach coding agents (Devin, Claude Code, Cursor, Codex,
  Windsurf) the Dovetail way of working, so generated UI looks like it belongs.
- **Docs** — this site, on GitHub Pages.

## Status

Early days. The docs site and agent skills land first; tokens, components, and the registry
follow. Everything is MIT licensed.

## Repository layout

```
docs/       Docusaurus documentation site (deployed to GitHub Pages)
skills/     Agent skills — the "how to build with Dovetail" knowledge
packages/   Published packages (tokens, react components) — coming soon
registry/   shadcn-style component registry — coming soon
```

## Quick start (planned)

```bash
# Install the tokens once
npm install @dovetail/tokens   # name TBD

# Add a component with the shadcn CLI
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

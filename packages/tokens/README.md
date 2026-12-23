# @dovetail/tokens

The foundation of Dovetail: every visual value as a `--dt-*` CSS variable, in light and dark,
with a Tailwind CSS v4 `@theme` mapping so utilities like `bg-surface` and `text-fg-muted`
resolve to the tokens.

## Install

```bash
npm install @dovetail/tokens
```

## Use

Tailwind v4 project — import after `tailwindcss`:

```css
/* globals.css */
@import "tailwindcss";
@import "@dovetail/tokens";
```

Any CSS project — the variables work standalone (the `@theme`/`@custom-variant` blocks are
ignored without Tailwind):

```css
.card {
  background: var(--dt-surface);
  color: var(--dt-fg);
  border: 1px solid var(--dt-border);
  border-radius: var(--dt-radius-lg);
  box-shadow: var(--dt-shadow-sm);
}
```

## Theming

- **Light/dark:** light values live on `:root`, dark on `.dark`. Toggle with
  `document.documentElement.classList.toggle('dark', …)`.
- **Scoped themes:** `.dt-light` and `.dt-dark` re-declare the full set for their subtree —
  render a light island inside a dark page or vice versa.
- **Accent:** override `--dt-accent`, `--dt-accent-soft`, and `--dt-accent-text` together.

Full reference: [foundations docs](https://thompson-software.github.io/dovetail/docs/foundations/color)
(color, type, spacing, radius, elevation, motion, layout) and the `dovetail-tokens` agent skill.

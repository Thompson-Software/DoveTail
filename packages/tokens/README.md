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

- **Light/dark:** light values live on `:root`, dark on `.dark`, `.dt-dark`, or
  `[data-theme="dark"]` — class- and attribute-based consumers both work. Toggle with
  `document.documentElement.classList.toggle('dark', …)` or `data-theme`.
- **Scoped themes:** `.dt-light` / `.dt-dark` / `[data-theme="light"|"dark"]` re-declare the full
  set for their subtree — render a light island inside a dark page or vice versa.
- **Accent:** override `--dt-accent`, `--dt-accent-soft`, `--dt-accent-text`, and
  `--dt-accent-strong-fg` together — the strong pair is the foreground/background
for solid accent fills; mid-tone `--dt-accent` carries neither white nor dark text cleanly.

Full reference: [foundations docs](https://thompson-software.github.io/dovetail/docs/foundations/color)
(color, type, spacing, radius, elevation, motion, layout) and the `dovetail-tokens` agent skill.

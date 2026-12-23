---
name: dovetail-theming
description: Dovetail theming — light/dark mode, accent colors, token overrides, and avoiding theme flash. Use when wiring dark mode, switching themes, branding an app with Dovetail, overriding tokens for a custom look, or debugging theme-related bugs. Read alongside dovetail-tokens for the variable names being overridden.
---

# Dovetail theming

A theme is a set of values for the `--dt-*` CSS variables. Dovetail ships light and dark; accents
and custom themes are variable overrides — no component changes needed.

## Light and dark

- Light is the default (`:root`). Dark redefines the same variables under `.dark`.
- Toggle by adding/removing the `dark` class on `<html>` (or any ancestor — tokens cascade).
- Both modes are always defined; there is no `prefers-color-scheme` magic inside tokens. The
  consumer decides the default and whether to follow the OS:

```ts
// Respect OS by default, remember the user's choice
const stored = localStorage.getItem("theme");
const theme = stored ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.classList.toggle("dark", theme === "dark");
```

- Prevent flash of wrong theme: run the theme decision in an inline script in `<head>` before
  first paint (Next.js: a small client component with `suppressHydrationWarning` on `<html>`;
  plain HTML: the snippet above inlined).

## Scoped themes

`.dt-light` and `.dt-dark` re-declare the full token set for their subtree — a light island
inside a dark page or vice versa. Use them for previews, docs, and embedded widgets; never for
page-level theming (that's `.dark` on `<html>`).

## Accent

`--dt-accent`, `--dt-accent-soft`, and `--dt-accent-text` carry the theme accent — selected states,
focus rings, primary actions, first chart series. Override all three together; never override just
one.

## Custom themes

Any scoped override works because everything reads variables:

```css
/* A branded theme, opt-in via [data-theme="brand"] */
[data-theme="brand"] {
  --dt-accent: #6d28d9;
  --dt-accent-soft: #6d28d91f;
  --dt-accent-text: #5b21b6;
}
```

Rules for custom themes:

- Provide both modes (`[data-theme="brand"]` and `[data-theme="brand"].dark`, or nested `.dark`).
- Status colors (`--dt-success` etc.) are semantic — leave them alone unless re-branding the whole
  system.
- Verify contrast: `--dt-accent-text` on `--dt-accent-soft` must hold ≥ 4.5:1 in both modes; run
  `dovetail-check` against a themed page.
- Radius and density can be retuned by remapping `--dt-radius-*` / `--dt-space-*`, but ship themes
  that way only when a real need exists — consistency is the product.

## Never

- Never set colors with JS (`el.style.color = ...`) to theme — change the class/attribute instead.
- Never introduce a second theming mechanism (CSS-in-JS vars, per-component theme props) alongside
  tokens.
- Never hardcode a theme color inside a component — that is what `--dt-accent` is for.

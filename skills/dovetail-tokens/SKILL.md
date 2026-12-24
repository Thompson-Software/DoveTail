---
name: dovetail-tokens
description: The Dovetail design token system — every CSS variable for color, spacing, typography, radius, elevation, motion, and layout, plus the rules for using them. Use when styling any UI with Dovetail, when a value is missing and you need to know whether a token exists, when wiring light/dark mode, or when contributing new tokens. Read before writing any CSS or className that touches color, spacing, type, shadow, or timing.
---

# Dovetail tokens

Tokens are CSS custom properties with the `--dt-` prefix. Components and consumer code read tokens;
nothing else. They ship as a single `tokens.css` in `packages/tokens/` (`@dovetail/tokens` once
published) that consumers import once into their global CSS. This skill documents the contract —
`packages/tokens/tokens.css` is the implementation; keep the two in sync.

## Naming

- `--dt-<category>-<name>` for values, e.g. `--dt-space-4`, `--dt-radius-md`.
- Status colors come in triples: `--dt-<status>`, `--dt-<status>-soft` (background tint),
  `--dt-<status>-text` (accessible text on the soft tint).
- Dark mode redefines the same variables under `.dark` — never create `-dark` token variants.

## Color

Semantic colors (the ones you should reach for):

| Token | Use |
| --- | --- |
| `--dt-bg` | Page background |
| `--dt-canvas` | Secondary background (sidebars, wells, inset areas) |
| `--dt-surface` | Cards, panels, default component background |
| `--dt-raised` | Menus, popovers, anything floating above surface |
| `--dt-subtle` / `--dt-muted` / `--dt-track` | Soft fills, chips, tracks — in increasing emphasis |
| `--dt-fg` / `--dt-fg-muted` / `--dt-fg-subtle` | Text, from primary to quietest |
| `--dt-border` / `--dt-border-soft` / `--dt-edge` | Hairlines and edges |
| `--dt-accent` / `--dt-accent-soft` / `--dt-accent-text` / `--dt-accent-fg` | Selected, focused, primary-action tint; `-fg` is text/icons on an accent fill (the theme accent) |
| `--dt-success` `--dt-warning` `--dt-danger` `--dt-info` (+`-soft`, `-text`) | Status |
| `--dt-inverse` / `--dt-inverse-fg` | Inverted surfaces (dark buttons on light mode) |
| `--dt-scrim` | Overlay behind modals/drawers |

Rules:

- Text on `--dt-surface` uses `--dt-fg`; secondary text `--dt-fg-muted`; hints/placeholders
  `--dt-fg-subtle`. Do not pick a gray by eye.
- Status `-text` is the only status color safe for text on `-soft`; the base status color is for
  icons, borders, and fills.
- `--dt-accent` follows the active theme accent — never hardcode the accent hex. When overriding
  the accent, set all four accent tokens together; `--dt-accent-fg` pairs with `--dt-accent` as a
  fill (dark stone on ember — do not swap in white).
- For alpha needs use `color-mix(in srgb, var(--dt-fg) 8%, transparent)` or the provided `-soft`
  tokens; do not invent opacity hexes.

## Spacing

4px base scale. `--dt-space-<n>` = n × 4px.

`--dt-space-1` 4 · `2` 8 · `3` 12 · `4` 16 · `5` 20 · `6` 24 · `8` 32 · `10` 40 · `12` 48 ·
`16` 64 · `20` 80 · `24` 96

Component padding, gaps, and margins come from this scale only. Layout spacing between sections uses
the same scale — there is no separate "section spacing" token.

## Typography

- Families: `--dt-font-sans`, `--dt-font-mono`. Components use `font-sans`/`font-mono` utilities;
  never name a font family directly.
- Sizes: `--dt-text-xs` through `--dt-text-6xl` (a modular scale; exact rem values live in
  `tokens.css`). Use the size tokens, not `text-[15px]`.
- Line height and tracking travel with the size tokens — do not set `leading-*` or `tracking-*`
  unless overriding for a specific reason.
- Weights: `--dt-weight-regular|medium|semibold|bold`. Body copy is regular; emphasis is medium+.

## Radius

`--dt-radius-xs` · `--dt-radius-sm` · `--dt-radius-md` · `--dt-radius-lg` · `--dt-radius-xl` ·
`--dt-radius-full`

Pick by component size: controls use `sm`/`md`, cards `lg`, pills/avatars `full`. Do not round
randomly.

## Elevation

Tonal first, shadow second. Resting elements (cards, tables, panels, inputs, buttons) are flat —
they separate through the surface ladder plus a `--dt-border` hairline, never a shadow. Shadows
mean floating: every menu, popover, dialog, drawer, toast and floating bar uses
`--dt-shadow-overlay`, whose first layer is a 1px `--dt-edge` ring — the ring IS the border, so
floating elements don't add a `border` class. `--dt-shadow-xs` is for control thumbs only
(switch, slider, segmented control); `--dt-shadow-inset` for pressed states. `sm`/`md`/`lg` exist
for consumers but library components don't use them.

Borders are alpha in both modes and the dark ladder runs stronger (border 14% white, soft 7%,
edge 18%) — black shadows and faint hairlines both die on near-black surfaces, so dark mode
separation comes from the border ladder, not elevation.

## Motion

- Durations: `--dt-dur-1` 100ms · `--dt-dur-2` 150ms · `--dt-dur-3` 200ms · `--dt-dur-4` 300ms ·
  `--dt-dur-5` 500ms. Micro-interactions use 1–2; entrances/exits 3–4; large transitions 5.
- Easings: `--dt-ease-standard` (default), `--dt-ease-in`, `--dt-ease-out`, `--dt-ease-in-out`.
- Every animated component must respect `prefers-reduced-motion` — provide an instant or
  cross-fade fallback.

## Layout

- Breakpoints (min-width): `--dt-bp-sm` 640px · `--dt-bp-md` 768px · `--dt-bp-lg` 1024px ·
  `--dt-bp-xl` 1280px. Mobile-first; these match Tailwind defaults. Note: `var()` is invalid
  inside `@media` queries, so the Tailwind `sm:`/`md:`/`lg:` utilities use literal values that
  must stay in sync with `--dt-bp-*` — use the tokens only in hand-written media queries.
- Containers: `--dt-container-sm/md/lg/xl` max-widths for page content.
- Z-index scale: `--dt-z-base|dropdown|sticky|overlay|modal|toast|tooltip` — never arbitrary z values.

## Using tokens in Tailwind v4

`tokens.css` includes an `@theme inline` block that maps tokens to utilities, so `bg-surface`,
`text-fg-muted`, `rounded-md`, `shadow-card` etc. resolve to the tokens. Prefer the semantic
utility names over arbitrary values (`bg-[#fff]` is a bug, not a style).

## Adding a token

1. Check the list above and the docs foundations pages first — reuse beats new.
2. Name it semantically (`--dt-<category>-<intent>`), not by value (`--dt-blue-500` is a primitive;
   primitives are allowed but components must consume semantic tokens).
3. Define it for both `:root` and `.dark`, then add the `@theme` mapping if it should be a utility.
4. Document it on the matching docs foundations page.

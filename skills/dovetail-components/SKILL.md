---
name: dovetail-components
description: Dovetail component conventions — API design, prop vocabulary, required states, accessibility rules, and file layout for authoring or extending components. Use when building a new Dovetail component, reviewing one, wiring props, or deciding how a component should behave. Read alongside dovetail-tokens for the values components must use.
---

# Dovetail components

Components are plain React + TypeScript + Tailwind v4, one file each, reading only Dovetail tokens.
Consumers own the files — they can read, edit, and restyle them. That is the point.

## File anatomy

```text
components/dovetail/<name>.tsx        # the component (or <name>/<name>.tsx)
```

Conventions:

- Named exports only: `export function Button(...)`. No default exports.
- Props interface named `<Name>Props`, exported.
- `className` is always accepted and merged **last** so consumers can override.
- Native HTML attributes pass through via `...rest` on the root element.
- `"use client"` only when the component genuinely needs client interactivity.
- Icons come from the Dovetail icon set (planned) or `lucide-react` as a stopgap — never inline
  one-off SVGs.

## Prop vocabulary

Use these names consistently so components feel like one family:

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | `primary` `secondary` `ghost` `danger` (per component) | Visual weight/emphasis |
| `size` | `sm` `md` `lg` | Control sizing; `md` is default |
| `tone` | `neutral` `accent` `success` `warning` `danger` `info` | Status-colored surfaces (badges, alerts, toasts) |
| `disabled` | boolean | Unavailable; also sets `aria-disabled` where needed |
| `loading` | boolean | Shows spinner, blocks interaction, `aria-busy` |
| `fullWidth` | boolean | Fills container (inputs, buttons in forms) |
| `icon` / `iconPosition` | ReactNode / `start` `end` | Leading/trailing icon slots |

If a component needs something outside this vocabulary, name it after what it does
(`onConfirm`, `defaultOpen`) — never `type2`, `mode1`, or `color`.

## Surface, border, and shadow rules

- **Resting = flat.** Cards, panels, inputs, tables and buttons use the surface ladder plus
  `border-border` — never a resting shadow. Shadows mean floating.
- **Floating = `shadow-overlay`, no border class.** Menus, dialogs, drawers, toasts, popovers,
  floating toolbars: `bg-surface shadow-overlay`. The overlay shadow's first layer is a 1px
  `--dt-edge` ring — that ring IS the element's border, so adding `border border-border` doubles
  it. In dark mode the ring does nearly all the separation work.
- **Border vocabulary:** `border-border` for structure, `border-border-soft` for hairline
  dividers inside a panel. Never arbitrary `border-[#…]` or `border-gray-*`.
- **Radius vocabulary:** controls `rounded-md`, panels/menus `rounded-lg`, modals/large sheets
  `rounded-xl`, pills and circular controls `rounded-full`. Nothing outside the scale.
- Control thumbs (switch, slider, segmented control) keep `shadow-xs` — a mechanical metaphor,
  not elevation.

## Text-field chrome — one contract

Every input-family component (Input, Textarea, Select, SearchInput, Combobox, chip containers,
grid editors, dense embedded fields) composes the shared helpers in `input-styles.ts` instead of
re-writing class strings:

- `inputBase` — surface, border, ink, placeholder, motion, disabled treatment
- `inputFocus` / `inputFocusWithin` — the accent ring, for fields themselves vs. containers that
  delegate focus to an inner control
- `inputSizes` / `inputClasses({size, error})` — the sm/md/lg geometry and full composition

Append only layout and icon-padding overrides (`cn(inputBase, inputFocus, 'w-16 px-2 py-1.5')`):
directional padding safely cascades over the size shorthands, and `error` swaps the border to
`border-danger`. Never fork the chrome — if the base should change, change it once in
`input-styles.ts`. Bare inputs inside an already-chromed container (chip boxes, composite fields)
stay chromeless; the container carries the contract.

## Required states

Every interactive component must visibly handle:

- **default** — resting look
- **hover** — pointer feedback (pointer devices only where it matters)
- **focus-visible** — keyboard focus ring using the accent token; never `outline: none` without a
  replacement
- **active/pressed** — subtle press feedback
- **disabled** — reduced emphasis + `disabled`/`aria-disabled`; no hover effects
- **loading** — where async (buttons, submits): spinner, blocked interaction, `aria-busy`
- **empty/error** — where data-driven (tables, lists, pickers): designed empty and error states,
  not blank space

## Accessibility rules

- Use the right element: `<button>` for actions, `<a>` for navigation, never `<div onClick>`.
- Every form control has a programmatic label (`<label>`, `aria-label`, or `aria-labelledby`).
- Overlays (dialog, drawer, popover, menu): focus moves in on open, is trapped while open, returns
  to the trigger on close; `Escape` closes; background is inert.
- Menus and listboxes: arrow-key navigation, `aria-activedescendant` or roving tabindex,
  typeahead where the pattern calls for it.
- Icon-only controls require `aria-label`.
- Text contrast ≥ 4.5:1 (≥ 3:1 for large text); targets ≥ 24×24px.
- Respect `prefers-reduced-motion` for every transition/animation.

## Composition

- Build complex components by composing simpler ones (Dialog uses Button; Card composes
  CardHeader/CardBody only if the split earns its keep — prefer a single flexible component first).
- Expose `children` for content; use explicit props (`title`, `description`) for chrome the
  component owns.
- Do not add features "for later." A component ships when its states and a11y are done.

## When extending vs composing

- Extend a component (add a `size`, a `tone`) when the request is the same component with a
  different flavor.
- Compose (new component using existing ones) when the request is a new pattern.
- If unsure whether something belongs in Dovetail at all: it belongs if three unrelated projects
  would use it unchanged.

## Roadmap

Before designing a component API, check `roadmap.md` in this folder: the component may already
be specced with its composition notes and wave ordering. Build what's specced the way it's
specced; update the roadmap when a decision gate is settled or a component ships.

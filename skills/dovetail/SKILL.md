---
name: dovetail
description: Build UI with the Dovetail design system. Use when creating screens, components, pages, dashboards, forms, tables, or overlays that should look and behave consistently with Dovetail — or when a project already uses Dovetail tokens/components. Covers the plan → find → build → wire → check workflow, when to reach for Dovetail vs plain CSS, and the rules that keep interfaces consistent. For token values read dovetail-tokens; for component API rules read dovetail-components; for light/dark and accents read dovetail-theming; for the quality gate read dovetail-check.
---

# Dovetail

Dovetail is an open-source design system: CSS-variable design tokens, React components, blocks,
templates, and icons — all cut to fit the same grid so interfaces stay consistent and easy to
understand. It is named for the woodworking joint: two shaped pieces that interlock into one
strong structure.

## The way of working

Every UI task follows six steps, in order. Do not skip ahead.

1. **Sketch.** Before writing markup, write a short plan: the regions of the screen, which Dovetail
   piece fills each one, its states (empty, loading, error, populated), and what moves.
2. **Find.** Search for an existing component, block, or template before writing anything.
   Dovetail already covers common patterns — do not reinvent them.
3. **Install.** Bring in the real files through the registry/shadcn CLI or by copying them from the
   repo. Never paste code you have not read.
4. **Read the API.** Open the component's source or docs page and use its actual props. Never invent
   prop names, variants, sizes, or event names.
5. **Wire.** Replace sample data with real data and connect every callback to a real action. Keep
   the component's look and behavior intact.
6. **Check.** Run the page checker (`dovetail-check`) at desktop and mobile widths in light and
   dark, fix what it reports, then summarize what you did in a few lines.

## When to use what

| The request | Do this |
| --- | --- |
| A screen or section Dovetail covers (dashboard, settings, checkout, chat, pricing) | Assemble from blocks/templates; compose components |
| One control or pattern (button, input, card, table, dialog, badge) | Use the matching component |
| Something Dovetail does not have | Compose it from Dovetail components + tokens, keeping the same look |
| Nothing close exists | Say so, then build with tokens — do not force a bad match |
| Plain layout (page grid, stack of cards, spacing) | Tokens and utilities only; no component needed |

## Rules that keep interfaces consistent

- **Tokens, not values.** Never hardcode hex colors, pixel spacing, font sizes, radii, shadows, or
  durations when a Dovetail token exists. If a needed value has no token, propose the token — do not
  invent a one-off.
- **Semantic over primitive.** Prefer `--dt-surface` over a raw gray; the intent should be readable
  in the code.
- **Read before you write.** A component's real props beat your assumptions. If docs and source
  disagree, source wins.
- **States are part of the component.** Every interactive element needs hover, focus-visible,
  active, disabled, and loading treatment — and respects reduced motion.
- **Accessible by default.** Keyboard reachable, visible focus, correct roles and labels, ≥4.5:1
  text contrast, ≥24px targets. The `dovetail-check` skill has the full gate.
- **One file per component.** Components are self-contained; consumers own the code and can edit
  it freely.

## Topic skills — read only when the task touches them

- `dovetail-tokens` — every token: color, spacing, type, radius, elevation, motion, layout
- `dovetail-components` — component API conventions and authoring rules
- `dovetail-theming` — light/dark mode, accents, customization
- `dovetail-check` — the page checker script and the review checklist

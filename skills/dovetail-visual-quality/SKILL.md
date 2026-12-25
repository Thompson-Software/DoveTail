---
name: dovetail-visual-quality
description: Visual craft standard for Dovetail UI. Use when building, changing, or reviewing any component, block, or page — before declaring UI work done. Covers geometric integrity (circles must be circular), surface separation, contrast floors, crowded-layout stress, and the zoomed-inspection routine in both themes. Pairs with dovetail-check, which automates the measurable parts.
---

# Dovetail visual quality

"Looks fine" at a glance is how defects ship. Every visual bug that cost a redesign round in
this repo — squashed circles, invisible dark-mode inputs, UA button chrome, washed-out helper
text — passed a casual look and failed a close one. This skill is the close look, systematized.

The automated half lives in `dovetail-check` (`check-page.mjs`); this skill is the judgment half
plus the anti-pattern catalog. Do both before calling UI work done.

## The inspection routine

1. **Zoom in.** Screenshot at `deviceScaleFactor: 2` or `3` and look at individual elements, not
   the page. Ellipse-vs-circle, ragged icon edges, 1px misalignments, and muddy text are all
   invisible at page scale. When a shape matters, measure it: `getBoundingClientRect()` width
   must equal height for anything circular — don't eyeball geometry.
2. **Both themes, every time.** Dark mode is not a palette swap — borders weaken, shadows die,
   and soft tints shift. Never verify only the theme you developed in.
3. **Stress the layout.** Narrow the container, lengthen the label, add the tenth row. Defects
   live in crowded states: compressed shapes, truncated text, wrapping meta, colliding actions.
   The comfortable empty-state demo proves nothing.
4. **Interact.** Hover, focus, expand, complete. States are where polish lives — a component
   that only looks right at rest is half done.
5. **After bulk-editing demo fences, crawl for compile errors.** Regex/scripted edits to
   `jsx live` blocks can silently mangle syntax (a missing comma between object literals,
   an import of a non-existent export). The page still renders — the RESULT pane just shows
   `SyntaxError`/`ReferenceError` text. Sweep every affected page in a browser and scrape
   each playground container for `SyntaxError|ReferenceError|TypeError|is not defined`
   before calling the edit done.
6. **Compare against the intent.** If the design says circle, measure a circle. If it says
   quiet, check the borders actually recede. Discrepancies between intent and render are bugs
   even when the render is "close."

## Anti-pattern catalog

Each of these shipped once. None may ship again.

**Squashed circular chrome.** Any circular element (`rounded-full` with equal width/height)
inside a flex row can be compressed into an ellipse — `flex-shrink` defaults to `1` and fixed
widths do not protect against it. Every circular element in a flex layout needs `shrink-0`.
This applies to checkbox dots, avatars, stepper circles, swatches, count bubbles, icon
containers. The checker detects live compression (`distortedShapes`); `shrink-0` prevents it
even in layouts you didn't test.

**UA chrome leaking.** In no-preflight usage, unstyled form controls render browser chrome —
2px outset borders on buttons, inset fields, native arrows. The base reset in `tokens.css` must
neutralize *every* dimension of it (borders included). When a component renders boxes or rings
nobody wrote, suspect the reset before suspecting the component.

**Invisible separation in dark mode.** Black shadows cannot separate dark surfaces — there is
nothing darker to cast onto. Resting elements separate with surface steps plus the border
ladder; floating elements use `shadow-overlay`, whose first ring is the border. If a dark-mode
surface needs a shadow to read, the surface system is being misused. See
`docs/foundations/elevation`.

**Quiet text sliding under the floor.** `fg-subtle` is for hints and captions, and it must
still clear 4.5:1 on every surface it lands on — including layered tints, where soft
backgrounds raise the effective background luminance. Never alpha-reduce text tokens
(`text-fg/60` and friends) — the ladder exists so you don't have to. Tone text pairs with its
own soft tint only (`success-text` on `success-soft`); cross-pairings are untested contrast.

**Hit areas that match the visual.** Small visuals are fine; small targets are not. An 18px
circle checkbox still needs a 24px target — pad the control, keep the visual centered inside.
The checker flags targets under 24px.

**Bullets and chrome in no-preflight lists.** Bare `<ul>`/`<li>` render markers outside the
component's control. Every list in a component carries `list-none` and explicit padding.

**Decorative-looking interactive states.** Hover/focus/active must be visible in both themes.
A hover that lightens in light mode often needs to lighten *more* in dark mode to read against
the darker surface — check, don't assume.

### Text on mid-tone chromatic fills

WCAG's luminance ratio doesn't capture chromatic vibration: black on ember-600 measures 4.91:1
(passing AA) yet reads muddy in practice. Any saturated mid-tone fill — accent, red, blue — has
this trap: neither white nor dark text reads cleanly on it. The system answer is a deepened fill
(`bg-accent-strong` / `bg-danger-strong`) with its paired foreground. The checker enforces this:
chromatic backgrounds (channel spread > 60) require 6.0:1 for normal text and 4.5:1 for large.

## The bar

A component is visually done when, in both themes at desktop and mobile widths:

- geometry is true — circles circular, squares square, alignment exact at 3x zoom
- the checker reports 0 errors and 0 warnings
- crowded and empty states both hold up
- every interactive state (rest/hover/focus/active/disabled) is visible and intentional

If any of those is unverified, the work is unfinished — say so rather than shipping "probably
fine."

- **Infima typography leaking into demos** — the docs theme's `.markdown li + li { margin-top }` prose rule hits every `li` inside live RESULT panes, silently shifting non-first items in steppers, tree views, and menus. Neutralized in custom.css for playground previews, but remember it when a demo's spacing looks phantom-shifted: suspect host-page typography before suspecting the component. Copyable components with strict geometry (stepper) also carry explicit `m-0` as defense, since consumers drop them into prose-styled containers too.

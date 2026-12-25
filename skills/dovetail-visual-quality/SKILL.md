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
5. **Audit the chrome, not just the content.** Navbars, footers, sidebars, and toggles sit
   outside every content-scoped review — the navbar theme toggle rendered three squashed icons
   for weeks because every audit swept page content and demos while the chrome broke in plain
   sight. Include the persistent frame in the inspection pass: navbar icons and toggles, footer
   columns, sidebar collapse behavior, search trigger.
6. **Measure alignment, don't eyeball it.** Icon-to-text, badge-to-label, dot-to-title: compute
   centers from `getBoundingClientRect()` and compare. A 2px misalignment is invisible at page
   scale and glaring at zoom — and its cause (strut noise, margin nudges) is invisible in the
   render no matter how long you look. The measurement *is* the diagnosis.
7. **After bulk-editing demo fences, crawl for compile errors.** Regex/scripted edits to
   `jsx live` blocks can silently mangle syntax (a missing comma between object literals,
   an import of a non-existent export). The page still renders — the RESULT pane just shows
   `SyntaxError`/`ReferenceError` text. Sweep every affected page in a browser and scrape
   each playground container for `SyntaxError|ReferenceError|TypeError|is not defined`
   before calling the edit done.
8. **Compare against the intent.** If the design says circle, measure a circle. If it says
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
The checker flags targets under 24px. The recurring offenders and their exact fixes: icon-only
dismiss/close buttons (`p-1` around a 12px glyph measures 20px wide — `p-1.5` hits exactly 24),
dense tree/expander rows (text rows measure 20-22px tall — `min-h-6` on the interactive row hits
24 with no visible density change), and `min-w-*`/`min-h-*` floors that prevent flex compression
on narrow viewports (a `min-w-16` end label overflowed a 390px page by 2px — floors that exist
only for rhythm should be `min-w-0` so text can wrap instead). WCAG 2.5.8's spacing exception
does not rescue rows packed tighter than 24px apart — adjacent targets must each be 24 or the
failure stands.

**Magic-number icon nudges.** Never align icons with margin nudges (`mt-0.5`, `mt-1`) inside
`items-start` flex rows. Two compounding failures: the nudge is a guess at the line metrics, and
a plain inline `<span>` wrapper adds inline-formatting strut noise on top — measured
misalignments were 3.2px (alert, 20px icon) and 6.6px (toast, 16px icon). Since text line boxes
are fixed multiples (text-sm = 20px), the deterministic construction is a flex wrapper sized to
the line height: `flex h-5 shrink-0 items-center` centers any icon on the first line by
construction, immune to icon size and strut noise. Verify by measurement, not eyeball:
`(svgRect.top + svgRect.height/2) - (textRect.top + lineHeight/2)` must be ~0. The checker
automates this (`iconAlignment`).

**Cascade-layer inversion eating hide/show rules.** When the docs site (or any consumer) puts
framework chrome styles in `@layer`s and Dovetail's `base` layer orders *later*, element-level
resets in base — even a humble `svg { display: inline-block }` — beat every class-level rule in
the earlier layers *regardless of specificity*. Cascade layers trump specificity outright. This
shipped once: the navbar theme toggle renders three mode icons and hides two with layered
`display: none`; the base svg reset overrode it and all three rendered side by side. Two rules
follow. When *authoring* base resets, treat bare-element `display`/`visibility`/`position`
declarations as dangerous — they reach every layer below them. When *debugging* "this element
should be hidden but isn't," check computed display against layer order before suspecting the
component — the tell is a hide rule that exists in the served CSS but never enters the browser's
cascade. The repair is layer-aware: re-declare the victim rules unlayered (unlayered author
styles beat all layers) or control layer ordering at the earliest stylesheet — no selector
specificity trick inside the layers can win.

**Bullets and chrome in no-preflight lists.** Bare `<ul>`/`<li>` render markers outside the
component's control. Every list in a component carries `list-none` and explicit padding.

**Decorative-looking interactive states.** Hover/focus/active must be visible in both themes.
A hover that lightens in light mode often needs to lighten *more* in dark mode to read against
the darker surface — check, don't assume.

**Demos that hide the design rationale.** A floating or contrast-dependent component demoed in
an empty padded void reads as a defect even when it's correct — a dark inverse pill floating
over nothing looks like dark mode leaking, because nothing in the frame shows *why* it needs
maximum contrast. Demo components in their real context: floating bars over scrolling rows
(preferably tinted/selected ones), popovers anchored to their trigger, empty states inside the
container they'd actually fill. If the demo can't explain the design decision visually, the
prose must — name the pattern and preempt the misreading explicitly.

**Theme-flipping tokens verified in one theme only.** Any component built on flipping tokens
(inverse pairs, theme-scoped shades) has two failure modes that look identical at rest in one
theme: working correctly, and hardcoded/wrong. Measure the computed background/foreground in
*both* themes — the flip must actually happen (`bg` in light ≠ `bg` in dark). "It uses the
token" is not verification; hardcoded hex that happens to match one theme passes every casual
look.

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

## Dark-mode standards (measured, non-negotiable)

Dark themes fail in predictable ways. Judge them by measurement, not vibes:

- **Primary text**: pure white (#fafaf9/#fff) at 16:1+ is harsh for sustained
  reading. Target ~13-14:1 (stone-200 class) per Material/Apple high-emphasis
  practice. Keep role separation: muted ~2x below primary, subtle never below 4.5:1.
- **Overlay edge rings**: an edge ring measuring above ~2:1 against its surface
  reads as a chrome rim (the "beveled window" defect). Target 1.4-1.6:1 — quiet
  hairlines that separate floating layers without drawing attention.
- **Hairline borders**: above ~2.5:1 effective contrast they read as a grid of
  chrome lines. Target ~2.0 for borders, ~1.4 for soft borders.
- **Filled accent buttons**: pastel fills with dark text read neon on dark pages.
  The professional consensus (GitHub/Linear dark) is deep saturated fills with
  light text — the same treatment the light theme uses. Must still pass the 6.0
  chromatic-fill bar (mid-tones fail it; the 800-shade class passes).
- **Surface ladder**: steps below ~1.1:1 luminance ratio blend into each other.
  Small absolute lifts are perceptually amplified in near-black — prefer several
  small steps over one big jump.
- **Bright accents are for strokes, not fills**: thin accent highlights (progress
  fills, focus rings, links, icons) SHOULD stay lightened/saturated in dark mode —
  they are the one place brightness belongs.

When changing dark tokens, edit ONLY inside the dark theme block — custom
properties compute where defined — and re-measure the contrast checker output
in dark mode before committing.

---
name: dovetail-check
description: Verify a page built with Dovetail before handing it back. Use after building or changing any UI — runs a Playwright audit at desktop and mobile widths in light and dark (overflow, contrast, accessible names, tap targets, focus visibility, broken images, console errors) and saves screenshots, then walks a manual checklist. Also use when reviewing UI for quality or accessibility.
---

# Dovetail check

The quality gate. Run it after building any screen, and use the checklist when reviewing UI by
hand. It exists so "looks done" means "verified," not "hopes so."

## Run the page checker

The target project needs Playwright installed (`npm i -D playwright && npx playwright install
chromium`). Then, with the app running:

```bash
node .devin/skills/dovetail-check/scripts/check-page.mjs http://localhost:3000
```

In the Dovetail repo itself, also run `node skills/dovetail-check/scripts/check-fences.mjs
docs/docs` (no server needed) after editing `jsx live` demo fences — they compile only in the
browser, so broken syntax is invisible to tsc/builds.

Options: `--theme light,dark` · `--viewport desktop,mobile` · `--out <dir>` · `--max <n>` (cap
findings per check). Defaults: both themes, both viewports, out `.dovetail-check/`.

The script opens the page at 1440px and 390px in light and dark, and reports:

- horizontal overflow (with the offending elements)
- text under 12px
- low-contrast text (WCAG ratio, flags < 4.5:1 / < 3:1 large)
- interactive elements without an accessible name
- interactive targets under 24×24px
- squashed circular elements — round chrome compressed by crowded flex rows
  (probes `flex-shrink` compression directly; fix is `shrink-0`)
- leading icons misaligned with the first text line — measures svg center vs
  line-center geometry in start-aligned flex rows, so it catches every cause
  (margin nudges, inline strut noise, size mismatches). Fix is never another
  nudge: wrap the icon in `flex h-5 shrink-0 items-center` — a flex box sized
  to the line height centers the icon by construction
- images without `alt`
- keyboard focus with no visible indicator
- console errors and uncaught page errors

It saves a screenshot of every view under `.dovetail-check/<timestamp>/` so you can look at what it
measured. Exit code 1 means error-level findings; warnings alone exit 0.

## Auto-correct mechanical anti-patterns

`fix-patterns.mjs` scans component sources and rewrites the defect classes that are safe to
fix mechanically:

```bash
node .devin/skills/dovetail-check/scripts/fix-patterns.mjs src/           # dry run — reports
node .devin/skills/dovetail-check/scripts/fix-patterns.mjs src/ --write   # applies
```

- **list-hardening** — `<ul>`/`<ol>` without `list-none` leaks UA disc markers and 40px of
  `padding-inline-start` in no-preflight consumers. Recognizes already-hardened lists including
  `cn()`-wrapped class expressions; complex multi-line cases are reported for manual review
  rather than guessed at.
- **icon-nudge** — margin nudges (`mt-0.5`/`mt-1`) on icon-wrapper spans misalign the icon
  with the first text line by 2-7px. Rewrites to the deterministic centering wrapper
  `flex h-5 items-center`. Only fires on purely structural wrapper spans — a span carrying
  visual classes (`size-*`, `rounded-full`, `bg-*`) is the visual element itself and is never
  touched.

After `--write`, verify with `check-page.mjs` — the runtime audit is the backstop for
everything the codemod can't statically prove.

## Fix order

1. Console/page errors and horizontal overflow — these break the page.
2. Missing accessible names and invisible focus — keyboard and screen-reader users are locked out.
3. Contrast failures — check whether the fix is a token choice (`--dt-fg-muted` on `--dt-surface`
   is fine; `--dt-fg-subtle` on `--dt-canvas` may not be) before touching component code.
4. Small targets and tiny text — usually a `size` prop fix, not custom CSS.
5. Re-run the checker; do not report done with errors outstanding.

## Manual checklist

The script catches the measurable problems. These need eyes:

- [ ] Every interactive element shows hover, focus-visible, active, disabled, and loading states.
- [ ] Overlays trap focus, close on `Escape`, and return focus to the trigger.
- [ ] Transitions respect `prefers-reduced-motion` (test with OS reduce-motion on).
- [ ] The screen reads correctly at 390px — nothing clipped, overlapping, or requiring
      horizontal scroll.
- [ ] Light and dark both look intentional; no hardcoded colors fighting the theme.
- [ ] Geometry is true at high zoom — circles circular, alignment exact. See
      `dovetail-visual-quality` for the full inspection routine.
- [ ] Spacing, radii, and shadows come from tokens — no stray hex/px values in classNames.
- [ ] Empty, loading, and error states exist for every data-driven region.
- [ ] Copy is plain and specific: no "Click here," no lorem ipsum left behind.

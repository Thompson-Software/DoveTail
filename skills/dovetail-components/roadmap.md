# Dovetail component roadmap

Forward plan for expanding `@dovetail/ui` (and, where noted, `@dovetail/blocks`). Every entry is
an original Dovetail component: conceived here, specified here, built against the `--dt-*`
contract and the conventions in `SKILL.md`. Names and behavior are ours; nothing is copied,
forked, or ported from another library.

Admission bar (from `SKILL.md`): a component belongs if three unrelated projects would use it
unchanged. The waves below are ordered by leverage — ship order, not just priority. Check boxes
as components land.

## Decision gates — settle these before the wave that depends on them

1. **Motion policy** (before Wave 1). Today: CSS transitions, `prefers-reduced-motion` honored,
   zero runtime deps beyond `lucide-react`. Conversation interfaces pressure this — streaming
   text, shimmer states, presence. Options:
   - (a) Stay dependency-free: CSS keyframes + the Web Animations API for anything imperative.
     Keeps "copy the file, own it" absolutely true. **Recommended.**
   - (b) Adopt a motion library as a peer dependency. More power, but every consumer now installs
     and versions it — a real cost for a copy-and-own library.
2. **Streaming is a prop, never a behavior** (before Wave 1). Components render incremental state
   they are given (`streaming`, `state="running"`, partial content). No component fetches, polls,
   or opens sockets. Wiring belongs to the app.
3. **Chart architecture** (before Wave 3). Hand-rolled SVG, following the `sparkline` precedent —
   **recommended** — versus pulling in a chart dependency. Hand-rolled keeps the zero-dep promise
   and forces the token-derived series palette.
4. **Series color tokens** (before Wave 3). Charts need a categorical scale (`--dt-series-1…n`)
   added to `@dovetail/tokens` first, in both themes — never hex values inside chart components.

## Wave 1 — conversation interfaces

The empty quadrant in the library today: products that talk back. Twelve components, all static
under the hood — the app streams, the component renders.

- [x] `prompt-input` — growing multiline composer; attachment chips in, send/stop states,
  Enter sends / Shift+Enter newline, footer slots for model and mode pickers.
- [x] `chat-message` — one message: role layout, content slot, `streaming` and `error` states,
  actions slot (copy, retry). The atom of the wave.
- [x] `thinking-indicator` — working-state affordance (dots/shimmer variants), optional elapsed
  time, calm static fallback under reduced motion.
- [x] `suggestion-chips` — follow-up prompt chips; click fills or sends the composer.
- [x] `citation` — inline numbered source marker plus the source list under a response; hover
  preview composes `HoverCard`.
- [x] `conversation-list` — grouped history (today / yesterday / older), active item, inline
  rename and delete.
- [x] `starter-cards` — example-prompt grid for the empty conversation; replaces a blank screen.
- [x] `scroll-anchor` — floating jump-to-latest pill when scrolled up, optional unread count.
- [x] `branch-switcher` — chevrons + `2/4` counter moving across regenerated variants of a
  message.
- [x] `chat-feedback` — thumbs up/down with an optional reason popover.
- [x] `token-counter` — live token/cost readout; composes `RollingNumber`.
- [x] `context-meter` — context-window fill with warning tones; a specialization of
  `UsageMeter` — compose it, don't fork it.

## Wave 2 — agent supervision

Software that acts needs surfaces that ask, show, and answer for it. Roughly in build order —
the last two are the hard ones.

- [x] `tool-call` — expandable row: tool icon + name, one-line input summary, status
  (queued/running/done/error), duration; expanded shows input and output payloads.
- [x] `approval-request` — proposed action with its parameters laid out, approve/deny, optional
  "remember for this session."
- [x] `diff-block` — before/after with per-hunk accept and reject; composes `CodeBlock`.
- [x] `plan-steps` — numbered intended steps, each pending/active/done/skipped.
- [x] `run-card` — one run end to end: status, duration, cost, step count, expands into its
  tool calls.
- [x] `checks-list` — preflight rows: queued/running/passed/failed, blocking vs advisory.
- [x] `cost-estimate` — pre-run tokens/time/cost; deltas count in place via `RollingNumber`.
- [x] `run-log` — streaming log console: level filters with counts, search, follow-the-tail
  that pauses when the user scrolls up.
- [x] `human-checkpoint` — paused-run card: what happened so far, the one decision needed,
  choice input, resume.
- [x] `agent-inbox` — everything blocked on a person, urgency-ordered, answerable in the row.
- [x] `tool-catalog` — grouped available tools with enable switches and permission notes.
- [x] `trace-waterfall` — nested spans on a time axis, running spans shimmer, click to inspect.
  The centerpiece; do it last in the wave, do it well.

## Wave 3 — dataviz foundation + core charts

After gates 3–4. Shared internals first (scales, axis, grid, tooltip frame, series palette),
then the eight charts that cover most product dashboards. Exotic projections and network
diagrams are explicitly out — see anti-scope.

- [ ] chart internals module (not exported as a component): scale helpers, axis/grid, tooltip
  frame wired to `--dt-series-*`.
- [x] `line-chart` — multi-series, points optional, threshold line support.
- [x] `area-chart` — single and stacked.
- [x] `bar-chart` — grouped and stacked, horizontal variant.
- [x] `donut-chart` — segments + center metric slot.
- [x] `activity-heatmap` — year-of-days grid, intensity scale from one accent hue.
- [x] `funnel-chart` — stage bars with conversion percentages between stages.
- [x] `uptime-bars` — 90-day service-status strip.
- [x] `bullet-chart` — value vs target against qualitative ranges.

## Wave 4 — input, navigation, and feedback fill-ins

Completes the classic toolkit where it's genuinely missing. Extensions beat new files where a
sibling exists.

- [x] `date-range-picker` — two-month view, preset ranges; extends `date-picker` internals.
- [x] `multi-select` — combobox with chip summary; composes `chip-input` + `combobox` behavior.
- [x] `color-picker` — swatch grid plus hex field.
- [x] `transfer-list` — dual-pane move-between with search.
- [x] `people-picker` — avatar-bearing multi combobox; composes `Avatar`.
- [x] `country-select` — combobox with baked-in ISO data and flag/phone-code metadata.
- [x] `time-zone-picker` — combobox with UTC offsets and current-time hints.
- [x] `phone-input` — country prefix + national number formatting.
- [x] `card-input` — payment card number/expiry/CVC with brand detection. Formatting UI only —
  never touches a payment API.
- [x] `time-input` — segmented hh:mm entry.
- [x] `bottom-sheet` — mobile-first sheet with drag-to-dismiss; shares `Drawer` focus/scroll
  logic.
- [x] `form-wizard` — multi-step form shell composing `Stepper`, with per-step validation hooks.
- [x] `save-status` — saving/saved-at indicator for editor-style screens.
- [x] `error-summary` — form-level error list, each entry focus-links to its field.
- [x] toast stacking — extend `toast` with queueing, positional stacks, swipe-to-dismiss.
  Extension, not a new file.
- [x] `cron-builder` — visual schedule editor emitting cron + plain-language readout.
- [x] `api-request` — method/endpoint/status inspector row for developer surfaces.
- [x] `rate-limits` — API quota meters; composes `UsageMeter`.

## Wave 5 — data display expansion

- [x] `month-calendar` — full month grid with event dots/chips; feeds date pickers too.
- [x] `carousel` — scroll-snap based, arrow + dot controls, keyboard safe. No dependency.
- [x] `sortable-list` — drag reorder with keyboard reorder parity (space to lift, arrows to
  move). Dependency-free drag is real work — budget for it.
- [x] `org-chart` — tree layout of reporting lines; composes `Avatar`.
- [x] `gantt-chart` — bars on a time axis with dependencies optional.
- [x] `audio-player` — play/pause, scrub, speed, skip; native `<audio>` underneath.
- [x] `compare-slider` — before/after image wipe, draggable + keyboard.
- [x] `filter-builder` — rule rows (field/operator/value) composing `filter-bar` pieces.
- [x] `editable-grid` — spreadsheet-lite: cell edit, typeahead columns, keyboard traversal.
  Bounded scope — it is not a data-grid framework; if a consumer needs virtualization at
  scale, that's a different tool.
- [x] `review-summary` — star distribution bars + average; composes `Rating`.

## Wave 6 — composed sections for `@dovetail/blocks`

Application-shaped assemblies. Each is built from Wave 1–5 atoms, which is why they come last.
Boundary rule: if it's one interactive unit it stays in `ui`; if it's a page region it goes in
`blocks`.

- [x] `comment-thread` — composer + threaded replies + resolve state.
- [x] `activity-feed` — grouped actor/verb/object rows with time dividers.
- [x] `kanban-board` — columns of draggable cards; builds on `sortable-list`.
- [x] `pricing-table` — tier comparison with feature matrix; composes `comparison-table`.
- [x] `order-tracker` — purchase status timeline; composes `Stepper`/`Timeline`.
- [x] `notification-preferences` — channel × topic switch matrix.
- [x] `sign-in-options` — provider buttons + email form shell. UI only, no auth logic.
- [x] `changelog-entry` — versioned release-notes unit for docs-like surfaces.
- [x] `waitlist-form` — email capture with position/confirmation state.
- [x] `forgot-password-form` — reset-link request with inbox confirmation + resend.
- [x] `reset-password-form` — paired password fields, strength meter, match validation.
- [x] `verification-form` — OTP entry with resend cooldown and verified state.
- [x] `mfa-challenge-form` — second-factor sign-in step with backup-code fallback.
- [x] `mfa-setup-form` — enrollment: QR/secret panel, OTP confirm, backup codes.

## Wave 7 — templates for `@dovetail/templates`

Full-page starting points, assembled from blocks and components over the shared `AppShell`.
"Getting started" is the product here: a consumer copies one file and has a screen, not a
todo list. Tier A composes only what exists today; Tier B waits on its wave.

Tier A — buildable now:

- [ ] `PasswordReset` — request-link and choose-new-password screens; completes the auth set
  with `SignIn`/`SignUp`.
- [ ] `OnboardingFlow` — multi-step product setup: welcome, workspace, preferences, done;
  composes `Stepper` + `onboarding-checklist` patterns.
- [ ] `TeamSettings` — members table, role assignment, pending invites; composes `invite-link`,
  `settings-row`, `Table`.
- [ ] `BillingSettings` — current plan card, payment method, invoice history table. UI only —
  no payment-provider logic.
- [ ] `ProfilePage` — user profile view/edit; composes `profile-header`, `settings-row`,
  `inline-edit`.
- [ ] `DocsPortal` — documentation/knowledge layout: `sidebar-nav` + `scrollspy-toc` +
  `expanding-search` + article body. The template Dovetail's own docs would use.
- [ ] `ChangelogPage` — release-notes page: versioned entries in a `Timeline` spine with
  tone-badged change types.

Tier B — wave-dependent flagships:

- [ ] `ChatApp` (Wave 1) — conversation sidebar, message thread, composer. The template most
  consumers will copy first; it is the reason Wave 1 exists.
- [ ] `AgentConsole` (Wave 2) — run monitoring, approvals inbox, cost overview.
- [ ] `MetricsReport` (Wave 3) — chart-heavy analytics page: KPI row, line/bar/donut, heatmap.
- [ ] `StatusPage` (Wave 3) — public service status: `uptime-bars` per service, incident
  timeline.
- [ ] `CheckoutPage` (Wave 4) — commerce checkout: contact/shipping/payment steps composing
  `card-input`, order summary aside.

## Anti-scope — do not build, do not accept PRs for

- **Single-vertical components** — clinical, hospitality, fleet, education, property management.
  They fail the three-project test by construction; consumers compose those from our atoms.
- **Novelty effects** — ASCII art, particle gimmicks, physics toys. Delight is allowed only when
  it carries information and survives reduced-motion.
- **Anything that copies, forks, ports, or paraphrases another component library's code or
  content.** Inspiration ends at "this category of component exists and matters." Design,
  implementation, naming, and docs are written here, against our tokens.
- **Runtime dependencies beyond `lucide-react`** without an explicit decision-gate outcome.

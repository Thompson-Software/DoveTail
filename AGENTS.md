# Dovetail — agent guide

Open-source design system: design tokens (CSS variables), React + Tailwind v4 components,
blocks/templates, icons, agent skills, and a Docusaurus docs site on GitHub Pages. MIT licensed.

## Repository layout

- `docs/` — Docusaurus site (the documentation). Source markdown lives in `docs/docs/`. The site
  imports `packages/tokens/tokens.css` so foundations pages render live token swatches.
- `skills/` — agent skills (`SKILL.md` + scripts). Canonical home; consumers install via
  `npx skills add Thompson-Software/dovetail` or copy into `.devin/skills/` etc.
- `packages/tokens/` — `@dovetail/tokens`: the `--dt-*` CSS variables + Tailwind v4 `@theme`
  mapping. **This is the contract** — components and docs consume it, never hardcode values.
- `packages/ui/` — React components (166 modules: the 20 originals plus overlays — Dialog,
  Tooltip, Popover, DropdownMenu, CommandPalette, Toast, Drawer, Lightbox…, actions — IconButton,
  SplitButton, CopyButton, Kbd…, choice — SegmentedControl, Slider, Combobox, Rating…, navigation —
  SidebarNav, TreeView, Stepper…, feedback — AlertBanner, EmptyState, UsageMeter…, data display —
  StatCard, Sparkline, JsonViewer…, developer — InstallCommand, EnvVars…, conversation interfaces — PromptInput, ChatMessage, ThinkingIndicator, Citation, ConversationList…, agent supervision — ToolCall, RunCard, TraceWaterfall, AgentInbox…, dataviz — LineChart, BarChart, DonutChart…)): plain TS + Tailwind v4
  classes resolving only `--dt-*` tokens.
  Deps install per-package (`npm --prefix packages/ui install`); docs alias `@dovetail/ui` →
  `packages/ui/src` via the local plugin in `docs/docusaurus.config.ts`.
- `packages/blocks/` — `@dovetail/blocks`: 25 assembled sections (SiteNav, Hero, Features,
  Pricing, Footer, StatsRow, EmptyState, PageHeader, AuthCard, LogoCloud, Testimonials, CtaBanner,
  CommentThread, ActivityFeed, PricingTable, OrderTracker, NotificationPreferences, SignInOptions,
  ChangelogEntry, WaitlistForm, ForgotPasswordForm, ResetPasswordForm,
  VerificationForm, MfaChallengeForm,
  MfaSetupForm) importing `@dovetail/ui`.
  Same conventions; aliased the same way in docs.
- `packages/templates/` — `@dovetail/templates`: 21 full-page templates (MarketingLanding,
  PricingPage, Dashboard, SettingsPage, DataTable, BlogPost, SignIn, SignUp, NotFound,
  PasswordReset, OnboardingFlow, TeamSettings, BillingSettings, ProfilePage, DocsPortal,
  ChangelogPage, ChatApp, AgentConsole, MetricsReport, StatusPage, CheckoutPage) plus the
  shared AppShell. Aliased `@dovetail/templates` in docs.
- `registry/` — shadcn-style registry. **Not built yet.**

## Commands

```bash
npm run docs:dev     # Docusaurus dev server (localhost:3000)
npm run docs:build   # production build → docs/build
npm run docs:serve   # serve the production build
```

Docs deps install with `npm --prefix docs install` (or `cd docs && npm install`).

## Conventions

- **Skills first.** `skills/` is the knowledge layer — keep SKILL.md files short, prescriptive, and
  scannable. Topic skills load on demand; do not duplicate their content into core skills.
- **Tokens are the contract.** Everything visual resolves to `--dt-*` CSS variables (see
  `skills/dovetail-tokens/SKILL.md`). Components and docs must not hardcode colors, spacing, type
  sizes, radii, shadows, or durations.
- **Docs dogfood.** The docs site imports `packages/tokens/tokens.css` and must consume it: docs
  CSS uses `var(--dt-*)` (spacing/type/radius/elevation included — no `0.4rem` literals). The only
  place framework variables appear is `docs/src/css/custom.css`, where Infima's `--ifm-*` vars are
  *aliased* to `--dt-*` so the whole site theme follows the tokens.
- **Docs honesty.** Mark planned/unbuilt features as "planned" or "coming soon." Never document
  behavior that does not exist yet.
- **Provenance.** Dovetail is original work. Never name another component library, design-system
  vendor, or their products anywhere in the repo: not in commit messages, PR titles or bodies,
  docs prose, demo UI text, component or file names, code comments, or screenshots. Comparison
  research stays out of the repo entirely. If a component concept is inspired by something seen
  in the wild, the inspiration ends at "this category exists" — design, implementation, naming,
  copy, and docs are written here, against our tokens. Do not copy, fork, port, or paraphrase
  third-party code or content.
- **One file per component**: named exports, `<Name>Props` interface, `className` merged last
  (via `cn`), native props via `...rest`. See `skills/dovetail-components/SKILL.md`.
- **Theming** is `.dark` class / `[data-theme]` attribute + `--dt-*` overrides only. See
  `skills/dovetail-theming/SKILL.md`.
- **Live playgrounds.** ````jsx live fences render via `@docusaurus/theme-live-codeblock` +
  react-live. Three overrides in `docs/src/theme/` shape them: `ReactLiveScope` injects all
  exports (plus a `require` shim and a curated lucide set) into eval scope, `Playground`
  strips `import` lines before evaluation (they stay visible in the editor for copying —
  react-live cannot eval import declarations inline), and `Playground/Preview` wraps the
  result pane in `.dt-live-canvas`. Inline playgrounds must be a **single JSX expression** —
  no `const`/`function` statements; ````jsx live noInline fences may use statements and must
  end in `render(<Demo />)`. If a demo needs a new module or lucide icon, extend
  `ReactLiveScope`. String literals in demos cannot span lines — use `\n` escapes.
- **The canvas reset.** The docs run without Tailwind preflight (Infima is the site base),
  but consumers' apps ship it — so `custom.css` carries a `@layer utilities` reset scoped
  to `.dt-live-canvas` that reproduces preflight inside previews (element margins, list
  bullets, Infima's blockquote/table/code decorations). Everything is `:where()`-wrapped at
  zero specificity: it beats UA/Infima defaults by layer order, and component utility
  classes always beat it. Components must never rely on docs prose styles — if a bare
  semantic element looks wrong only inside playgrounds, extend the canvas reset, not the
  component.

## Verifying UI work

UI work is not done until it is *visually* verified — measured, not glanced at. The rule:

1. Run the page checker on every affected route. Zero errors, zero warnings — warnings are
   findings, not noise:

   ```bash
   node skills/dovetail-check/scripts/check-page.mjs http://localhost:3000
   ```

   Requires `playwright` + `chromium` at the repo root. See `skills/dovetail-check/SKILL.md`.
2. Follow the inspection routine in `skills/dovetail-visual-quality/SKILL.md`: screenshots at
   2–3x zoom in **both themes**, crowded/narrow layout stress, every interactive state.
3. Measure geometry that matters. Circular elements must render circular — width equals
   height in `getBoundingClientRect()`. Any `rounded-full` element inside a flex layout needs
   `shrink-0`, because flex compression squashes fixed-size circles into ellipses. The
   checker catches live cases (`distortedShapes`); write the defense into the component.

Do not report UI work complete with verification skipped or findings outstanding — say what
is unverified instead.

## Git

- Branch: `main`. Conventional-ish commit messages; keep them short and why-focused.
- Do not commit `node_modules/`, `docs/build/`, `.docusaurus/`, or `.dovetail-check/` output.

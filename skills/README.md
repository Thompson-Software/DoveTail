# Dovetail agent skills

Skills that teach coding agents the Dovetail way of working: plan first, reuse what exists, read
the real API, wire real data, and verify before handing back. They work with Devin, Claude Code,
Cursor, Codex, Windsurf, and any agent that reads `SKILL.md` files.

## Install

With the [skills CLI](https://skills.sh):

```bash
npx skills add Thompson-Software/dovetail
```

It asks which agents to install into and places each skill in that agent's skills folder
(`.devin/skills/`, `.claude/skills/`, `.cursor/`, etc.).

Manually: copy a skill folder into your agent's skills directory. For Devin, that is
`.devin/skills/<name>/SKILL.md`.

## The skills

| Skill | What it does |
| --- | --- |
| `dovetail` | The core workflow — sketch → find → install → read → wire → check — plus when to use Dovetail vs plain CSS. Start here. |
| `dovetail-tokens` | Every design token (color, spacing, type, radius, elevation, motion, layout) and the rules for using them. |
| `dovetail-components` | Component API conventions, required states, accessibility rules, file layout. |
| `dovetail-theming` | Light/dark mode, accent overrides, custom themes, FOUC prevention. |
| `dovetail-check` | The page checker — a Playwright audit script plus the manual review checklist. The quality gate before "done." |
| `dovetail-visual-quality` | The visual craft standard — zoomed inspection, geometric integrity, both-themes verification, and the anti-pattern catalog. |

The core skill stays short on purpose; topic skills load only when a task touches them, so they
take little context.

## Updating

Re-run `npx skills add Thompson-Software/dovetail` to get the newest versions.

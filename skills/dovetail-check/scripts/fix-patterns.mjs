#!/usr/bin/env node
/**
 * Dovetail pattern fixer — mechanically corrects known anti-patterns in
 * component sources. Dry-run by default; pass --write to apply.
 *
 *   node fix-patterns.mjs <dir...> [--write]
 *
 * Rules (each encodes a defect that shipped once and must not ship again):
 *
 *   list-hardening   <ul>/<ol> without list-none leaks UA disc markers and
 *                    40px padding-inline-start in no-preflight consumers.
 *                    Fix: inject list-none into the class list.
 *
 *   icon-nudge       margin nudges (mt-0.5/mt-1) on bare icon-wrapper spans
 *                    misalign the icon with the first text line by 2-7px
 *                    (strut noise compounds the guess). Fix: replace the
 *                    margin token with the deterministic centering wrapper
 *                    `flex h-5 items-center`. Only fires on spans whose
 *                    static classes are purely structural (margin/shrink/
 *                    text-color) — a span carrying visual classes (size-*,
 *                    rounded-full, bg-*) IS the visual element, not a
 *                    wrapper, and is never touched.
 *
 * Everything the script rewrites is also detectable at runtime by
 * check-page.mjs — run it after --write to confirm.
 */

import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const write = args.includes("--write");
const dirs = args.filter((a) => !a.startsWith("--"));
if (!dirs.length) {
  console.error("usage: node fix-patterns.mjs <dir...> [--write]");
  process.exit(2);
}

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) {
      if (entry !== "node_modules" && !entry.startsWith(".")) yield* walk(p);
    } else if (/\.(tsx|jsx)$/.test(entry)) {
      yield p;
    }
  }
}

const results = [];

/* rule 1 — list hardening: <ul>/<ol> whose className lacks list-none.
   Conservative: only same-line opening tags. Complex multi-line cases are
   reported as skipped for manual review. */
function fixLists(src, file) {
  let count = 0, skipped = 0;
  const out = src.replace(
    /<(ul|ol)([^>\n]*?)>/g,
    (match, tag, attrs) => {
      if (!attrs.includes("className")) {
        // no className at all — inject one, unless the tag carries a
        // multiline-probably dynamic spread we can't judge
        if (attrs.includes("{...") || attrs.trim() === "") {
          if (attrs.trim() === "") {
            count++;
            return `<${tag} className="list-none"${attrs}>`;
          }
          skipped++;
          return match;
        }
        count++;
        return `<${tag} className="list-none"${attrs}>`;
      }
      // hardened if list-none appears anywhere in the tag attrs — covers
      // plain strings, cn('...'), and template-literal class expressions
      if (attrs.includes("list-none")) return match;
      // simple string className — inject
      const simple = attrs.match(/className=(["'`])([^"'`]*)\1/);
      if (simple) {
        count++;
        return match.replace(
          simple[0],
          `className=${simple[1]}list-none ${simple[2]}${simple[1]}`
        );
      }
      skipped++;
      return match;
    }
  );
  if (count || skipped) results.push({ file, rule: "list-hardening", count, skipped });
  return out;
}

/* rule 2 — icon-nudge wrapper spans.
   Matches <span className="mt-0.5 shrink-0 ..."> or cn('mt-0.5 shrink-0 ...')
   where every static class is structural-only. Rewrites the margin token to
   the deterministic centering construction. */
const STRUCTURAL = new Set([
  "mt-0.5", "mt-1", "shrink-0", "flex", "inline-flex",
  "text-fg-subtle", "text-fg-muted", "text-fg",
]);
function isWrapperSignature(cls) {
  const toks = cls.trim().split(/\s+/).filter(Boolean);
  if (!toks.some((t) => t === "mt-0.5" || t === "mt-1")) return false;
  if (!toks.includes("shrink-0")) return false;
  // any visual/structural class outside the safe set disqualifies — the span
  // is the visual element itself (dot, chip), not a wrapper
  return toks.every((t) => STRUCTURAL.has(t) || /^text-(accent|success|warning|danger|info)(-text)?$/.test(t));
}
function fixIconNudges(src, file) {
  let count = 0;
  // plain-string classNames
  let out = src.replace(
    /className=(["'`])([^"'`]*(?:mt-0\.5|mt-1)[^"'`]*)\1/g,
    (match, q, cls) => {
      if (!isWrapperSignature(cls)) return match;
      count++;
      const fixed = cls
        .split(/\s+/)
        .filter(Boolean)
        .flatMap((t) => (t === "mt-0.5" || t === "mt-1" ? ["flex", "h-5", "items-center"] : [t]))
        .join(" ");
      return `className=${q}${fixed}${q}`;
    }
  );
  // cn('...') first-argument strings
  out = out.replace(
    /cn\((["'`])([^"'`]*(?:mt-0\.5|mt-1)[^"'`]*)\1/g,
    (match, q, cls) => {
      if (!isWrapperSignature(cls)) return match;
      count++;
      const fixed = cls
        .split(/\s+/)
        .filter(Boolean)
        .flatMap((t) => (t === "mt-0.5" || t === "mt-1" ? ["flex", "h-5", "items-center"] : [t]))
        .join(" ");
      return `cn(${q}${fixed}${q}`;
    }
  );
  if (count) results.push({ file, rule: "icon-nudge", count, skipped: 0 });
  return out;
}

let files = 0, changed = 0;
for (const dir of dirs) {
  for (const file of walk(dir)) {
    files++;
    const src = readFileSync(file, "utf8");
    let out = fixLists(src, file);
    out = fixIconNudges(out, file);
    if (out !== src) {
      changed++;
      if (write) writeFileSync(file, out);
    }
  }
}

if (!results.length) {
  console.log(`fix-patterns: ${files} files scanned — no anti-patterns found`);
} else {
  console.log(`fix-patterns: ${files} files scanned`);
  for (const r of results) {
    console.log(
      `  ${r.rule}: ${r.count} ${write ? "fixed" : "would fix"} in ${r.file}` +
        (r.skipped ? ` (${r.skipped} complex case(s) skipped — review manually)` : "")
    );
  }
  if (!write) console.log("\ndry run — re-run with --write to apply, then verify with check-page.mjs");
}
process.exit(0);

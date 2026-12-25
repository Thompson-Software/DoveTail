#!/usr/bin/env node
/*
 * Generates the semantic-CSS flavor of Dovetail components: parallel vanilla
 * output where utility class strings become semantic classes (.dt-button,
 * .dt-button--primary) backed by a companion stylesheet.
 *
 * Correctness strategy: never reimplement utility semantics. The generator
 * reads the compiled dovetail.css and extracts each utility token's actual
 * compiled rule — full selector (including :is/:where/:has structural
 * wrappers), pseudo-classes, media context — then substitutes class names
 * mechanically. Semantic CSS is the same bytes Tailwind emits, re-keyed.
 *
 * Structural variants (peer-*, group-*) compile to multi-class selectors like
 *   :is(:where(.group):has(:is(:checked)) .group-has-\[\:checked\]\:bg-accent-strong)
 * The .peer/.group anchors are substituted with the component's own semantic
 * classes per the spec's "anchors" map, making the relationships self-contained.
 *
 * Spec format (scripts/semantic-spec.json), per component:
 *   out:      output file basename
 *   anchors:  {peer: semanticClass, group: semanticClass} for structural rules
 *   classes:  {className: {tokens, extra?, drop?}} — emission, in cascade order
 *             (base classes first, overriding modifiers after)
 *   edits:    [{find, replace}] — exact source-text replacements applied in
 *             order, one occurrence each; a find that misses fails loudly
 *
 * Usage: node scripts/build-semantic.mjs
 * Output: packages/ui/vanilla/<name>.tsx + <name>.css + dt-foundation.css
 */
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const require = createRequire(path.join(root, 'docs', 'package.json'));
const postcss = require('postcss');

/* ---- 1. lookup: token -> [{media[], selector, rawClass, decls}] ----------- */

function buildLookup(cssPath) {
  const css = fs.readFileSync(cssPath, 'utf8');
  const ast = postcss.parse(css);
  const lookup = new Map();

  const unescapeClass = (s) =>
    s.replace(/\\([0-9a-fA-F]{1,6})\s?/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
      .replace(/\\(.)/g, '$1');

  function record(rule, mediaStack) {
    const selector = rule.selector;
    if (/(?<!\\),/.test(selector)) return; // selector lists — escaped commas in arbitrary values don't count
    const decls = [];
    rule.walkDecls((d) => decls.push(`${d.prop}: ${d.value}`));
    if (!decls.length) return;
    // every class reference in the selector (escaped brackets/colons included)
    const classRe = /\.((?:\\(?:[0-9a-fA-F]{1,6}\s?|.)|[^\s.,>+~:()[\]#*])+)/g;
    let m;
    const seen = new Set();
    while ((m = classRe.exec(selector))) {
      const token = unescapeClass(m[1]);
      if (seen.has(token)) continue;
      seen.add(token);
      if (!lookup.has(token)) lookup.set(token, []);
      lookup.get(token).push({
        media: [...mediaStack],
        selector,
        rawClass: m[1],
        decls,
        simple: !selector.includes(' ') && !selector.includes('~') && !selector.includes(':is('),
      });
    }
  }

  function walk(container, mediaStack) {
    for (const node of container.nodes || []) {
      if (node.type === 'rule') {
        record(node, mediaStack);
      } else if (node.type === 'atrule') {
        if (node.name === 'media' || node.name === 'supports') {
          walk(node, [...mediaStack, `@${node.name} ${node.params}`]);
        } else {
          walk(node, mediaStack);
        }
      }
    }
  }
  walk(ast, []);
  return lookup;
}

/* ---- 2. selector transformation -------------------------------------------- */

function transformSelector(entry, semanticName, anchors) {
  let sel = entry.selector;
  // replace the utility class itself (raw escaped form) with the semantic name
  sel = sel.split(`.${entry.rawClass}`).join(`.${semanticName}`);
  // replace structural anchors — boundary-aware so .peer doesn't clip .peer-x
  for (const [anchor, semantic] of Object.entries(anchors || {})) {
    const re = new RegExp(`\\.${anchor}(?![\\w\\\\-])`, 'g');
    sel = sel.replace(re, `.${semantic}`);
  }
  return sel;
}

/* ---- 3. emit semantic rules for one class ---------------------------------- */

function emitRules(lookup, semanticName, tokens, anchors) {
  // group by (media, transformed selector) so same-context decls merge
  const groups = new Map();
  const missing = [];
  for (const token of tokens.split(/\s+/).filter(Boolean)) {
    const entries = lookup.get(token);
    if (!entries) {
      missing.push(token);
      continue;
    }
    for (const e of entries) {
      const sel = transformSelector(e, semanticName, anchors);
      const key = JSON.stringify({media: e.media, sel});
      if (!groups.has(key)) groups.set(key, {media: e.media, sel, decls: []});
      const g = groups.get(key);
      for (const d of e.decls) {
        const prop = d.split(':')[0];
        const idx = g.decls.findIndex((x) => x.split(':')[0] === prop);
        if (idx >= 0) g.decls.splice(idx, 1);
        g.decls.push(d);
      }
    }
  }
  let css = '';
  const order = [...groups.values()].sort((a, b) => a.media.length - b.media.length);
  for (const g of order) {
    const body = g.decls.map((d) => `  ${d};`).join('\n');
    let rule = `${g.sel} {\n${body}\n}`;
    for (let i = g.media.length - 1; i >= 0; i--) {
      rule = `${g.media[i]} {\n  ${rule.replace(/\n/g, '\n  ')}\n}`;
    }
    css += rule + '\n\n';
  }
  return {css, missing};
}

/* ---- 4. transform one component per its spec -------------------------------- */

function transform(componentName, spec, lookup) {
  const srcPath = path.join(root, 'packages/ui/src', `${componentName}.tsx`);
  let src = fs.readFileSync(srcPath, 'utf8');
  let cssOut = '';
  const allMissing = [];

  // emission — classes emit in spec order; cascade order is curated
  for (const [name, classSpec] of Object.entries(spec.classes)) {
    const tokenList = [classSpec.tokens || '', classSpec.extra || '']
      .join(' ')
      .split(/\s+/)
      .filter(Boolean)
      .filter((t) => !(classSpec.drop || '').split(/\s+/).includes(t))
      .join(' ');
    const {css, missing} = emitRules(lookup, name, tokenList, spec.anchors || {});
    cssOut += css;
    allMissing.push(...missing);
  }

  // textual transformation — positional consumption, loud misses
  for (const edit of spec.edits) {
    if (!src.includes(edit.find)) {
      console.log(`  MISS in ${componentName}: ${edit.find.slice(0, 70).replace(/\n/g, '⏎')}…`);
      continue;
    }
    src = src.replace(edit.find, edit.replace);
  }

  // cn() cleanup for string-only calls: dedupe + collapse to one line
  src = src.replace(/cn\(\s*((?:'[^']*'\s*,?\s*)+)\)/g, (whole) => {
    const parts = [...whole.matchAll(/'[^']*'/g)].map((m) => m[0]).filter((p) => p !== "''");
    const deduped = [...new Set(parts)];
    if (deduped.length === 1) return deduped[0];
    if (deduped.length === 0) return "''";
    return `cn(${deduped.join(', ')})`;
  });
  // drop trailing-comma artifacts: ", )" on one line
  src = src.replace(/,(\s*)\)/g, (whole, ws) => (ws.includes('\n') ? whole : ')'));

  src = `import './${spec.out}.css';\n` + src;

  const outDir = path.join(root, 'packages/ui/vanilla');
  fs.mkdirSync(outDir, {recursive: true});
  fs.writeFileSync(path.join(outDir, `${spec.out}.tsx`), src);
  const header = `/* ${spec.out}.css — generated semantic flavor. Do not edit by hand;\n   regenerate with scripts/build-semantic.mjs */\n\n`;
  fs.writeFileSync(path.join(outDir, `${spec.out}.css`), header + cssOut.trimEnd() + '\n');
  // downloadable copy on the docs site
  const staticDir = path.join(root, 'docs/static/vanilla');
  fs.mkdirSync(staticDir, {recursive: true});
  fs.copyFileSync(path.join(outDir, `${spec.out}.css`), path.join(staticDir, `${spec.out}.css`));
  return {missing: allMissing};
}

/* ---- foundation file -------------------------------------------------------- */

function buildFoundation(cssPath) {
  const css = fs.readFileSync(cssPath, 'utf8');
  const ast = postcss.parse(css);
  const parts = [];
  for (const node of ast.nodes || []) {
    if (node.type === 'atrule' && (node.name === 'property' || node.name === 'keyframes')) {
      parts.push(node.toString());
    } else if (node.type === 'rule' && node.selector.replace(/\s+/g, ' ') === ':root, :host') {
      parts.push(node.toString());
    }
  }
  const tokens = fs.readFileSync(path.join(root, 'packages/tokens/tokens.css'), 'utf8');
  const header = `/* dt-foundation.css — generated. Load ONCE before any dt-*.css component files.
   Contains: design tokens (light/dark), base hardening, and the underlying
   custom-property machinery the generated component styles reference. */\n\n`;
  const outDir = path.join(root, 'packages/ui/vanilla');
  fs.mkdirSync(outDir, {recursive: true});
  fs.writeFileSync(path.join(outDir, 'dt-foundation.css'), header + tokens.trimEnd() + '\n\n' + parts.join('\n\n') + '\n');
  const staticDir = path.join(root, 'docs/static/vanilla');
  fs.mkdirSync(staticDir, {recursive: true});
  fs.copyFileSync(path.join(outDir, 'dt-foundation.css'), path.join(staticDir, 'dt-foundation.css'));
  console.log('dt-foundation.css written');
}

/* ---- main ------------------------------------------------------------------- */

const cssPath = path.join(root, 'packages/ui/dovetail.css');
if (!fs.existsSync(cssPath)) {
  console.error('dovetail.css missing — run scripts/build-vanilla.mjs first');
  process.exit(1);
}
const lookup = buildLookup(cssPath);
console.log(`lookup built — ${lookup.size} tokens`);
buildFoundation(cssPath);

/* ---- vanilla runtime support files ------------------------------------------
   The semantic flavor is dependency-free: no tailwind-merge (semantic classes
   have no utility conflicts to resolve), no clsx. cn.ts is a self-contained
   clsx-compatible joiner. */
function writeSupportFiles() {
  const outDir = path.join(root, 'packages/ui/vanilla');
  const cn = `/* cn.ts — generated semantic-flavor runtime. Dependency-free clsx-compatible
   class joiner: semantic classes never need tailwind-merge conflict resolution. */
type ClassValue = string | number | bigint | boolean | null | undefined | ClassValue[] | Record<string, boolean>;

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === 'string' || typeof input === 'number' || typeof input === 'bigint') {
      out.push(String(input));
    } else if (Array.isArray(input)) {
      const inner = cn(...input);
      if (inner) out.push(inner);
    } else if (typeof input === 'object') {
      for (const [key, enabled] of Object.entries(input)) {
        if (enabled) out.push(key);
      }
    }
  }
  return out.join(' ');
}
`;
  fs.writeFileSync(path.join(outDir, 'cn.ts'), cn);
  fs.writeFileSync(path.join(outDir, 'globals.d.ts'), "declare module '*.css';\n");
  console.log('vanilla support files written');
}
writeSupportFiles();

const specs = JSON.parse(fs.readFileSync(path.join(root, 'scripts/semantic-spec.json'), 'utf8'));
let failed = false;
for (const [component, spec] of Object.entries(specs)) {
  const {missing} = transform(component, spec, lookup);
  if (missing.length) {
    failed = true;
    console.log(`${component}: ${missing.length} unresolved tokens: ${[...new Set(missing)].slice(0, 6).join(', ')}`);
  } else {
    console.log(`${component}: semantic flavor written`);
  }
}
if (failed) process.exit(1);

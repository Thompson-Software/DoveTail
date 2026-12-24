#!/usr/bin/env node
/*
 * Static parse check for every jsx-live fence in the docs.
 *
 * Live fences compile in the browser at runtime, so broken demo syntax is
 * invisible to tsc and production builds — the page renders fine except the
 * RESULT pane shows a SyntaxError. This catches them without needing a dev
 * server: extract each fence, strip imports like the live transform does,
 * and parse with the React preset.
 *
 * Usage: node skills/dovetail-check/scripts/check-fences.mjs [docsDir]
 * Exit 1 when any fence fails to parse.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const docsDir = process.argv[2] || path.join(process.cwd(), 'docs', 'docs');
// resolve babel through the docs workspace — the script itself has no deps
const require = createRequire(path.resolve(docsDir, '..', 'package.json'));
const babel = require('@babel/core');
const presetReact = require.resolve('@babel/preset-react');

const failures = [];
let total = 0;
for (const dir of fs.readdirSync(docsDir)) {
  const full = path.join(docsDir, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const f of fs.readdirSync(full).filter((f) => f.endsWith('.mdx'))) {
    const src = fs.readFileSync(path.join(full, f), 'utf8');
    const fences = [...src.matchAll(/````jsx live(?:[^\n]*)\n([\s\S]*?)````/g)];
    fences.forEach((m, i) => {
      total++;
      const stripped = m[1].replace(/^import[^\n]*\n/gm, '');
      try {
        babel.transformSync(stripped, {
          presets: [[presetReact, {runtime: 'classic'}]],
          filename: 'fence.jsx', configFile: false, babelrc: false,
        });
      } catch (e) {
        failures.push({file: `${dir}/${f}`, fence: i + 1, error: e.message.split('\n')[0].slice(0, 140)});
      }
    });
  }
}

if (failures.length) {
  console.error('Live fence parse failures:');
  for (const f of failures) console.error(`  ${f.file} fence #${f.fence}: ${f.error}`);
  process.exit(1);
}
console.log(`${total} live fences parse cleanly`);

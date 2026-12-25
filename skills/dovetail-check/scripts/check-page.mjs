#!/usr/bin/env node
/**
 * Dovetail page checker — audits a running page the way the dovetail-check
 * skill describes: desktop + mobile widths, light + dark themes.
 *
 * Usage:
 *   node check-page.mjs [url] [--theme light,dark] [--viewport desktop,mobile]
 *                       [--out dir] [--max n]
 *
 * Requires `playwright` (and its browser) installed in the project being
 * checked:  npm i -D playwright && npx playwright install chromium
 *
 * Exit code 1 when error-level findings exist, 0 otherwise.
 */

const args = process.argv.slice(2);
const flags = {};
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith("--")) {
    const key = args[i].slice(2);
    const next = args[i + 1];
    if (next && !next.startsWith("--")) {
      flags[key] = next;
      i++;
    } else {
      flags[key] = true;
    }
  } else {
    positional.push(args[i]);
  }
}

const URL_TO_CHECK = positional[0] || "http://localhost:3000";
const THEMES = (flags.theme || "light,dark").split(",").map((s) => s.trim());
const VIEWPORTS = (flags.viewport || "desktop,mobile").split(",").map((s) => s.trim());
const OUT_DIR = flags.out || ".dovetail-check";
const MAX = parseInt(flags.max || "25", 10);

const VIEWPORT_SIZE = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error(
    "Playwright is not installed in this project.\n" +
      "Install it with:  npm i -D playwright && npx playwright install chromium"
  );
  process.exit(2);
}

/* ------------------------------------------------------------------ */
/* In-page audit — serialized into the browser. Self-contained.        */
/* ------------------------------------------------------------------ */

function auditPage() {
  const findings = {
    overflow: [],
    tinyText: [],
    lowContrast: [],
    deadZIndex: [],
    unnamedControls: [],
    smallTargets: [],
    missingAlt: [],
    focusIssues: [],
    distortedShapes: [],
    iconAlignment: [],
  };

  const vw = document.documentElement.clientWidth;
  const MAX_LOCAL = 60;

  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return (
      r.width > 0 &&
      r.height > 0 &&
      s.visibility !== "hidden" &&
      s.display !== "none" &&
      s.opacity !== "0"
    );
  };

  const desc = (el) => {
    const tag = el.tagName.toLowerCase();
    let id = el.id ? `#${el.id}` : "";
    let cls = "";
    if (typeof el.className === "string" && el.className.trim()) {
      cls = "." + el.className.trim().split(/\s+/).slice(0, 2).join(".");
    }
    const label =
      el.getAttribute("aria-label") ||
      (el.innerText || "").trim().slice(0, 30) ||
      el.getAttribute("placeholder") ||
      "";
    return `${tag}${id}${cls}${label ? ` "${label}"` : ""}`.slice(0, 140);
  };

  const push = (arr, item) => {
    if (arr.length < MAX_LOCAL) arr.push(item);
  };

  /* ---- horizontal overflow ---- */
  const de = document.documentElement;
  if (de.scrollWidth > vw + 1) {
    push(findings.overflow, {
      detail: `page is ${de.scrollWidth}px wide in a ${vw}px viewport`,
    });
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 || r.left < -1) {
        push(findings.overflow, { detail: desc(el), right: Math.round(r.right) });
      }
    }
  }

  /* ---- text + contrast ---- */
  const parseColor = (str) => {
    const m = str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(",").map((p) => parseFloat(p));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };

  const effBg = (el) => {
    // Collect background layers from the element up to <html>, then composite
    // them bottom-up. Translucent tints (e.g. rgba(255,255,255,.1) code pills)
    // blend over the page instead of being mistaken for the backdrop.
    const layers = [];
    let node = el;
    while (node) {
      const bg = parseColor(getComputedStyle(node).backgroundColor);
      if (bg && bg.a > 0) layers.push(bg);
      node = node.parentElement;
    }
    let base = { r: 255, g: 255, b: 255 }; // assume white page behind everything
    for (let i = layers.length - 1; i >= 0; i--) {
      const L = layers[i];
      base = {
        r: Math.round(L.r * L.a + base.r * (1 - L.a)),
        g: Math.round(L.g * L.a + base.g * (1 - L.a)),
        b: Math.round(L.b * L.a + base.b * (1 - L.a)),
      };
    }
    return base;
  };

  const lum = ({ r, g, b }) => {
    const f = (c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };

  const contrast = (a, b) => {
    const l1 = lum(a);
    const l2 = lum(b);
    const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
    return (hi + 0.05) / (lo + 0.05);
  };

  let scanned = 0;
  for (const el of document.querySelectorAll("body *")) {
    if (scanned++ > 2500) break;
    if (!isVisible(el)) continue;

    // own direct text only — avoids double-counting nested markup
    const ownText = [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent)
      .join("")
      .trim();
    if (!ownText) continue;

    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize);

    if (size < 12) {
      push(findings.tinyText, {
        detail: desc(el),
        size: `${size}px`,
      });
    }

    const fg = parseColor(cs.color);
    if (!fg) continue;
    const bg = effBg(el);
    // alpha foregrounds composite over the background instead of being
    // measured as if opaque — a 60%-alpha label is quieter than it looks
    const effFg = fg.a < 1
      ? {
          r: Math.round(fg.r * fg.a + bg.r * (1 - fg.a)),
          g: Math.round(fg.g * fg.a + bg.g * (1 - fg.a)),
          b: Math.round(fg.b * fg.a + bg.b * (1 - fg.a)),
        }
      : fg;
    const ratio = contrast(effFg, bg);
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    // Chromatic fills vibrate. WCAG's luminance-only ratio doesn't capture
    // color contrast, so text on a saturated mid-tone fill (ember, red,
    // blue) can pass 4.5 yet read muddy in practice — black-on-ember was
    // 4.91:1 in the date picker and users still couldn't read it. When the
    // composited background is chromatic, demand more luminance separation.
    const chroma = Math.max(bg.r, bg.g, bg.b) - Math.min(bg.r, bg.g, bg.b);
    const chromatic = chroma > 60;
    const min = large ? (chromatic ? 4.5 : 3.0) : (chromatic ? 6.0 : 4.5);
    if (ratio < min) {
      push(findings.lowContrast, {
        detail: desc(el),
        ratio: ratio.toFixed(2),
        need: min,
        size: `${size}px`,
        chromatic: chromatic || undefined,
      });
    }
  }

  /* ---- z-layer integrity ---- */
  // A z-* class that computes to auto means the utility never generated —
  // Tailwind v4 has no named z-index namespace, so theme keys can silently
  // produce nothing, leaving overlays underneath sticky page chrome (this
  // exact bug put drawers under the docs navbar).
  for (const el of document.querySelectorAll('[class*="z-"]')) {
    const cls = (el.className || "").toString();
    if (!/(^|\s)z-(base|dropdown|sticky|overlay|modal|toast|tooltip)(\s|$)/.test(cls)) continue;
    if (!isVisible(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "static") continue;
    if (cs.zIndex === "auto") {
      push(findings.deadZIndex, { detail: desc(el), cls: cls.match(/z-\w+/)[0] });
    }
  }

  /* ---- interactive elements ---- */
  const CONTROL_SEL =
    'a[href],button,input:not([type="hidden"]),select,textarea,' +
    '[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],' +
    '[role="tab"],[role="menuitem"],[role="option"],summary,[tabindex]:not([tabindex="-1"])';

  const accessibleName = (el) => {
    const aria = el.getAttribute("aria-label");
    if (aria && aria.trim()) return true;
    const by = el.getAttribute("aria-labelledby");
    if (by) {
      const ref = document.getElementById(by);
      if (ref && ref.textContent.trim()) return true;
    }
    if (el.getAttribute("title")) return true;
    // .labels covers every labelable element (input, textarea, select,
    // button, meter, output, progress) — not just <input>.
    if (el.labels && el.labels.length) return true;
    if ((el.innerText || el.textContent || "").trim()) return true;
    if (el.tagName === "INPUT" && ["submit", "button", "reset"].includes(el.type) && el.value)
      return true;
    return false;
  };

  for (const el of document.querySelectorAll(CONTROL_SEL)) {
    if (!isVisible(el)) continue;
    // inert subtrees are decorative (e.g. scaled template previews) —
    // explicitly non-interactive, so tap-target/name checks don't apply.
    if (el.closest("[inert]")) continue;
    if (!accessibleName(el)) {
      push(findings.unnamedControls, { detail: desc(el) });
    }
    const r = el.getBoundingClientRect();
    // WCAG 2.5.8 exempts inline links inside sentences
    const inlineLink =
      el.tagName === "A" && getComputedStyle(el).display === "inline";
    // sr-only controls (checkbox/radio/switch pattern) are 1×1 clipped
    // inputs — the associated <label> is the real tap target, so they're
    // exempt only when a label actually provides that target.
    const clippedTiny = r.width <= 1 && r.height <= 1;
    const labelTarget =
      (el.labels && el.labels.length > 0) || !!el.closest("label");
    const exemptHidden = clippedTiny && labelTarget;
    if (!inlineLink && !exemptHidden && (r.width < 24 || r.height < 24)) {
      push(findings.smallTargets, {
        detail: desc(el),
        size: `${Math.round(r.width)}×${Math.round(r.height)}px`,
      });
    }
  }

  /* ---- distorted circular elements ----
     Circular chrome (checkbox dots, avatars, swatches, stepper circles)
     authored at equal width/height gets squashed into ellipses when it
     participates in an over-constrained flex row without shrink-0.
     Detection probes the compression directly: neutralize flex-shrink
     and re-measure — if the element grows, it was squashed. This catches
     real compression with no false positives from intentional pills. */
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest("[inert]")) continue;
    const s = getComputedStyle(el);
    if (s.flexShrink === "0" || s.display === "none" || s.visibility === "hidden") continue;
    const parent = el.parentElement;
    if (!parent) continue;
    const pd = getComputedStyle(parent).display;
    if (pd !== "flex" && pd !== "inline-flex") continue;
    const r = el.getBoundingClientRect();
    // probe first — compression can crush an element below any size floor,
    // so intent must be judged on the dimensions it *wants*, not the
    // squashed ones it got.
    el.style.flexShrink = "0";
    const grown = el.getBoundingClientRect();
    el.style.flexShrink = "";
    const dw = grown.width - r.width;
    const dh = grown.height - r.height;
    if (dw < 1 && dh < 1) continue;
    const gmin = Math.min(grown.width, grown.height);
    const gmax = Math.max(grown.width, grown.height);
    const radius = parseFloat(s.borderTopLeftRadius);
    const circularIntent = radius >= gmin * 0.4;
    if (!circularIntent || gmin < 4 || gmax > 96) continue;
    push(findings.distortedShapes, {
      detail: desc(el),
      size: `${Math.round(r.width)}×${Math.round(r.height)}px, wants ${Math.round(grown.width)}×${Math.round(grown.height)} — add shrink-0`,
    });
  }

  /* ---- leading-icon first-line alignment ----
     In items-start flex rows, a leading icon must center on the first
     text line. The failure modes seen in practice: magic-number nudges
     (mt-0.5 pushing 2px low) compounding with inline-formatting strut
     noise (a plain span wrapper adds its own line-box metrics) for
     measured misalignments of 2-7px. The correct construction is a flex
     wrapper sized to the line height: `flex h-5 shrink-0 items-center`.
     Detection measures geometry directly — svg center vs first-line
     center — so it catches every cause, not just known patterns.
     Restricted to icon-sized svgs (8-24px): larger leading visuals
     (avatars) legitimately center across multi-line content instead. */
  const measuredIcons = new Set();
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest("[inert]")) continue;
    const cs = getComputedStyle(el);
    if ((cs.display !== "flex" && cs.display !== "inline-flex") ||
        // modern engines compute flex-start as flow-start (Box Alignment
        // spec); accept every spelling of start-aligned cross axis
        !/^(flex|flow)-start$|^start$/.test(cs.alignItems) ||
        cs.flexDirection.startsWith("column")) continue;
    const first = el.firstElementChild;
    if (!first) continue;
    const svg = first.tagName === "svg" ? first : first.querySelector("svg");
    if (!svg || measuredIcons.has(svg)) continue;
    const sr = svg.getBoundingClientRect();
    if (sr.height < 8 || sr.height > 24 || sr.width === 0) continue;
    // first text line in the following sibling — the deepest first
    // element with its own direct text, approximating the first line
    const sibling = first.nextElementSibling;
    if (!sibling) continue;
    let lineEl = null;
    for (const node of [sibling, ...sibling.querySelectorAll("*")]) {
      const own = [...node.childNodes].some(
        (n) => n.nodeType === 3 && n.textContent.trim()
      );
      if (own) { lineEl = node; break; }
    }
    if (!lineEl) continue;
    const tr = lineEl.getBoundingClientRect();
    if (tr.width === 0) continue;
    // icon must actually lead the text horizontally, else it isn't a
    // leading icon (could be a trailing or independent element)
    if (tr.left - sr.right > 48 || tr.left < sr.left) continue;
    const lh = parseFloat(getComputedStyle(lineEl).lineHeight);
    if (!lh) continue;
    measuredIcons.add(svg);
    const delta = (sr.top + sr.height / 2) - (tr.top + lh / 2);
    if (Math.abs(delta) > 1.5) {
      push(findings.iconAlignment, {
        detail: desc(el),
        delta: `${delta.toFixed(1)}px — center the icon on the first line with a flex wrapper sized to the line height (flex h-5 items-center), not margin nudges`,
      });
    }
  }

  /* ---- images ---- */
  for (const el of document.querySelectorAll("img")) {
    if (!isVisible(el)) continue;
    if (!el.hasAttribute("alt")) {
      push(findings.missingAlt, { detail: desc(el) });
    }
  }

  return findings;
}

/* ------------------------------------------------------------------ */

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const browser = await chromium.launch();
const report = { url: URL_TO_CHECK, views: [], totals: { errors: 0, warnings: 0 } };

const SEVERITY = {
  overflow: "error",
  unnamedControls: "error",
  missingAlt: "error",
  lowContrast: "error",
  consoleErrors: "error",
  focusIssues: "warning",
  smallTargets: "warning",
  tinyText: "warning",
  distortedShapes: "error",
  deadZIndex: "error",
  iconAlignment: "warning",
};

for (const vpName of VIEWPORTS) {
  const size = VIEWPORT_SIZE[vpName];
  if (!size) {
    console.error(`Unknown viewport "${vpName}". Use desktop or mobile.`);
    process.exit(2);
  }
  for (const theme of THEMES) {
    const label = `${vpName}-${theme}`;
    const view = { label, errors: 0, warnings: 0, findings: {}, consoleErrors: [] };

    const context = await browser.newContext({
      viewport: size,
      colorScheme: theme === "dark" ? "dark" : "light",
    });
    const page = await context.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        view.consoleErrors.push(msg.text().slice(0, 200));
      }
    });
    page.on("pageerror", (err) => {
      view.consoleErrors.push(`pageerror: ${String(err).slice(0, 200)}`);
    });

    try {
      await page.goto(URL_TO_CHECK, { waitUntil: "networkidle", timeout: 30000 });
    } catch {
      await page.goto(URL_TO_CHECK, { waitUntil: "load", timeout: 30000 }).catch(() => {});
    }
    await page.waitForTimeout(400);

    // apply the theme the way consumers do
    await page.evaluate((t) => {
      document.documentElement.classList.toggle("dark", t === "dark");
      document.documentElement.setAttribute("data-theme", t);
    }, theme);
    await page.waitForTimeout(250);

    const found = await page.evaluate(auditPage);

    // keyboard focus visibility — real Tab presses
    const focusables = await page.$$(
      'a[href],button,input:not([type="hidden"]),select,textarea,[tabindex]:not([tabindex="-1"]),summary,[role="button"]'
    );
    const focusChecked = new Set();
    for (let i = 0; i < Math.min(10, focusables.length + 2); i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        if (!el.matches(":focus-visible")) return null;
        const cs = getComputedStyle(el);
        const outlineVisible =
          cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0;
        const shadowVisible = cs.boxShadow !== "none";
        return {
          desc:
            el.tagName.toLowerCase() +
            (el.id ? `#${el.id}` : "") +
            ((typeof el.className === "string" && el.className.trim()
              ? "." + el.className.trim().split(/\s+/)[0]
              : "") || ""),
          visible: outlineVisible || shadowVisible,
        };
      });
      if (info && !info.visible && !focusChecked.has(info.desc)) {
        focusChecked.add(info.desc);
        found.focusIssues.push({ detail: info.desc });
      }
    }

    if (view.consoleErrors.length) {
      found.consoleErrors = view.consoleErrors;
    }

    // screenshot
    const dir = `${OUT_DIR}/${stamp}`;
    const { mkdirSync } = await import("node:fs");
    mkdirSync(dir, { recursive: true });
    const shot = `${dir}/${label}.png`;
    await page.screenshot({ path: shot, fullPage: false });

    for (const [key, items] of Object.entries(found)) {
      if (!items || !items.length) continue;
      const sev = SEVERITY[key] || "warning";
      const capped = items.slice(0, MAX);
      view.findings[key] = capped;
      if (sev === "error") view.errors += capped.length;
      else view.warnings += capped.length;
      if (items.length > capped.length) {
        view.findings[key + "_truncated"] = items.length - capped.length;
      }
    }

    report.views.push(view);
    await context.close();
  }
}

await browser.close();

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

console.log(`\nDovetail check — ${URL_TO_CHECK}`);
console.log(`Views: ${report.views.map((v) => v.label).join(", ")}\n`);

for (const view of report.views) {
  const total = view.errors + view.warnings;
  console.log(`${view.label}`);
  console.log(`  errors: ${view.errors}   warnings: ${view.warnings}`);
  for (const [key, items] of Object.entries(view.findings)) {
    if (key.endsWith("_truncated")) continue;
    if (!Array.isArray(items) || !items.length) continue;
    const sev = SEVERITY[key] === "error" ? "✗" : "⚠";
    console.log(`  ${sev} ${key} (${items.length}):`);
    for (const item of items.slice(0, 8)) {
      const bits = Object.entries(item)
        .filter(([k]) => k !== "detail")
        .map(([k, v]) => `${k}=${v}`)
        .join(" ");
      console.log(`      ${item.detail}${bits ? ` — ${bits}` : ""}`);
    }
  }
  console.log("");
}

report.totals.errors = report.views.reduce((n, v) => n + v.errors, 0);
report.totals.warnings = report.views.reduce((n, v) => n + v.warnings, 0);
const shotDir = `${OUT_DIR}/${stamp}`;
console.log(`Screenshots: ${shotDir}/`);
console.log(
  `RESULT: ${report.totals.errors} errors, ${report.totals.warnings} warnings` +
    (report.totals.errors ? " — fix errors before handing back" : "")
);
process.exit(report.totals.errors ? 1 : 0);

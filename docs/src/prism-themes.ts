import {themes} from 'prism-react-renderer';
import type {PrismTheme} from 'prism-react-renderer';

/**
 * Docs-site syntax themes.
 *
 * The stock `github`/`dracula` themes fail WCAG AA on several token colors
 * (comments, strings, keywords sit at 2.5–4.3:1). The remaps below keep each
 * hue family but drop lightness until every token holds ≥ 4.5:1 on the code
 * background — which is `var(--dt-subtle)` in both modes, so code blocks
 * follow the Dovetail surface tokens instead of the theme's cool grays.
 */

const LIGHT_FIXES: Record<string, string> = {
  '#999988': '#6e6a5a', // comment — warm gray (4.97:1)
  '#e3116c': '#a80f57', // string — deep magenta (6.7:1)
  '#36acaa': '#0d6e6a', // entity/number — deep teal (5.6:1)
  '#00a4db': '#00689e', // keyword/atrule — deep blue (5.5:1)
  '#d73a49': '#a61e30', // function/tag — deep red (6.8:1)
};

const DARK_FIXES: Record<string, string> = {
  'rgb(98, 114, 164)': 'rgb(150, 165, 200)', // comment — lighter slate (6.8:1)
};

function fixTheme(theme: PrismTheme, fixes: Record<string, string>): PrismTheme {
  return {
    ...theme,
    plain: {...theme.plain, backgroundColor: 'var(--dt-subtle)'},
    styles: theme.styles.map((style) =>
      style.style?.color && fixes[style.style.color]
        ? {...style, style: {...style.style, color: fixes[style.style.color]}}
        : style,
    ),
  };
}

export const prismLight = fixTheme(themes.github, LIGHT_FIXES);
export const prismDark = fixTheme(themes.dracula, DARK_FIXES);

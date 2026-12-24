import type {PrismTheme} from 'prism-react-renderer';

/**
 * Docs-site syntax themes — custom warm palette.
 *
 * Stock themes (github/dracula) are blue/violet-dominant, which reads as the
 * docs' primary color on every page and clashes with Dovetail's warm stone +
 * ember brand. These are Gruvbox-inspired earth tones — red keywords, ember
 * tags, teal attributes, olive strings, plum constants — every token measured
 * ≥ 4.5:1 against the warm-stone code backgrounds (`var(--dt-subtle)` in both
 * modes). Keep it that way when editing: light bg #f5f5f4, dark bg #211d1a.
 */

export const prismLight: PrismTheme = {
  plain: {color: '#3c3836', backgroundColor: 'var(--dt-subtle)'},
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: '#6e6a5a'},
    },
    {
      types: ['punctuation', 'operator'],
      style: {color: '#57534e'},
    },
    {
      types: ['keyword', 'atrule', 'important', 'deleted'],
      style: {color: '#9d0006'},
    },
    {
      types: ['tag', 'selector'],
      style: {color: '#af3a03'},
    },
    {
      types: ['attr-name', 'entity', 'url'],
      style: {color: '#0f766e'},
    },
    {
      types: ['string', 'char', 'attr-value', 'inserted'],
      style: {color: '#6f6a0d'},
    },
    {
      types: ['boolean', 'number', 'constant', 'symbol', 'regex'],
      style: {color: '#8f3f71'},
    },
    {
      types: ['function', 'class-name', 'builtin'],
      style: {color: '#427b58'},
    },
    {
      types: ['property', 'variable'],
      style: {color: '#3c3836'},
    },
  ],
};

export const prismDark: PrismTheme = {
  plain: {color: '#ebdbb2', backgroundColor: 'var(--dt-subtle)'},
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: '#a89f8d'},
    },
    {
      types: ['punctuation', 'operator'],
      style: {color: '#a89984'},
    },
    {
      types: ['keyword', 'atrule', 'important', 'deleted'],
      style: {color: '#fb4934'},
    },
    {
      types: ['tag', 'selector'],
      style: {color: '#fe8019'},
    },
    {
      types: ['attr-name', 'entity', 'url'],
      style: {color: '#8ec07c'},
    },
    {
      types: ['string', 'char', 'attr-value', 'inserted'],
      style: {color: '#b8bb26'},
    },
    {
      types: ['boolean', 'number', 'constant', 'symbol', 'regex'],
      style: {color: '#d3869b'},
    },
    {
      types: ['function', 'class-name', 'builtin'],
      style: {color: '#fabd2f'},
    },
    {
      types: ['property', 'variable'],
      style: {color: '#ebdbb2'},
    },
  ],
};

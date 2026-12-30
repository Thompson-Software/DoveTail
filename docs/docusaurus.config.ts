import path from 'node:path';
import type {Config, Plugin} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import tailwindPostcss from '@tailwindcss/postcss';
import {prismLight, prismDark} from './src/prism-themes';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** Feeds Tailwind v4 into Docusaurus' existing postcss-loader pipeline and
 *  aliases @dovetail/ui to the canonical component sources — the docs site
 *  renders the same files consumers will copy. */
function dovetailTailwind(): Plugin {
  return {
    name: 'dovetail-tailwind',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins = [
        ...(postcssOptions.plugins ?? []),
        tailwindPostcss,
      ];
      return postcssOptions;
    },
    configureWebpack(config, isServer) {
      return {
        resolve: {
          alias: {
            '@dovetail/ui': path.resolve(__dirname, '../packages/ui/src'),
            '@dovetail/blocks': path.resolve(__dirname, '../packages/blocks/src'),
            '@dovetail/templates': path.resolve(__dirname, '../packages/templates/src'),
            '@dovetail/icons': path.resolve(__dirname, '../packages/icons/src'),
          },
        },
      };
    },
  };
}

// GitHub Pages project sites are served below the exact repository name,
// including its casing. CI passes PROJECT_NAME from the repository metadata so
// a rename does not require a docs change; local builds use the lowercase name.
const organizationName = process.env.ORGANIZATION_NAME ?? 'Thompson-Software';
const projectName = process.env.PROJECT_NAME ?? 'dovetail';
const baseUrl = `/${projectName}/`;

const config: Config = {
  title: 'Dovetail',
  tagline: 'Interfaces that fit together.',
  favicon: 'img/logo.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: {
      // v4 turns the faster family on; keep it — EXCEPT the rspack persistent
      // filesystem cache. It corrupts when two dev servers share the cache dir
      // (hard panic: "should have bucket pack metas") and has repeatedly served
      // stale module resolutions across alias/dependency changes. Memory cache
      // in dev is within a second or two of it.
      rspackPersistentCache: false,
    },
  },

  url: `https://${organizationName.toLowerCase()}.github.io`,
  baseUrl,

  // GitHub Pages deployment config.
  organizationName,
  projectName,

  onBrokenLinks: 'throw',

  // Live JSX playgrounds for component docs (````jsx live blocks).
  themes: ['@docusaurus/theme-live-codeblock'],

  plugins: [dovetailTailwind],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/Thompson-Software/dovetail/edit/main/docs/docs/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/Thompson-Software/dovetail/edit/main/docs/blog/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    announcementBar: {
      id: 'dovetail-launch',
      content: `Now with blocks, templates &amp; agent skills — MIT licensed, free forever. <a href="${baseUrl}docs/intro" style="font-weight:600">Read the docs →</a>`,
      // Token references, not literals: a fixed #1c1917 exactly matches the
      // dark frame surface (--dt-surface), so the bar merged into the shell
      // and erased the card's rounded-corner structure. accent-strong is the
      // same deep ember in both themes and collides with nothing.
      backgroundColor: 'var(--dt-accent-strong)',
      textColor: 'var(--dt-accent-strong-fg)',
      isCloseable: true,
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Dovetail',
      logo: {
        alt: 'Dovetail logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/docs/components/overview', label: 'Components', position: 'left'},
        {to: '/docs/blocks/marketing', label: 'Blocks', position: 'left'},
        {to: '/docs/templates/sign-in', label: 'Templates', position: 'left'},
        {to: '/search', label: 'Search', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          href: 'https://github.com/Thompson-Software/dovetail',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Product',
          items: [
            {label: 'Components', to: '/docs/components/overview'},
            {label: 'Blocks', to: '/docs/blocks/marketing'},
            {label: 'Templates', to: '/docs/templates/sign-in'},
            {label: 'Introduction', to: '/docs/intro'},
          ],
        },
        {
          title: 'Docs',
          items: [
            {label: 'Foundations', to: '/docs/foundations/color'},
            {label: 'Installation', to: '/docs/guides/installation'},
            {label: 'Theming', to: '/docs/guides/theming'},
            {label: 'Using with AI', to: '/docs/guides/using-with-ai'},
            {label: 'Contributing', to: '/docs/guides/contributing'},
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Thompson-Software/dovetail',
            },
            {label: 'Blog', to: '/blog'},
            {label: 'Agent skills', to: '/docs/guides/using-with-ai'},
          ],
        },
      ],
      copyright: `Built with Dovetail · MIT licensed · Copyright © ${new Date().getFullYear()} Thompson Software LLC.`,
    },
    prism: {
      theme: prismLight,
      darkTheme: prismDark,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

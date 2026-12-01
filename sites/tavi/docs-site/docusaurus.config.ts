import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'
import { themes as prismThemes } from 'prism-react-renderer'


const baseUrl = process.env.DOCS_BASE ?? '/tavi/docs/'

const config: Config = {
  title: 'Tavi Ceasornicaru',
  tagline: 'An interactive wristwatch movement on warm paper: wind it, slow it down, take it apart.',
  url: 'https://example.com',
  baseUrl,
  trailingSlash: true,
  future: { v4: true },
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  markdown: {
    format: 'detect',
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      { hashed: true, docsRouteBasePath: '/', indexBlog: false, indexPages: false },
    ],
  ],
  themeConfig: {
    colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.github },
    navbar: {
      title: 'Tavi Ceasornicaru',
      items: [{ to: '/', label: 'Docs', position: 'left' }],
    },
  } satisfies Preset.ThemeConfig,
}

export default config

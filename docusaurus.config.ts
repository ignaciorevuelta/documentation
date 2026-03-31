import {
  themes as prismThemes,
} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {Options as DocsOptions} from '@docusaurus/plugin-content-docs';
import type {Options as PageOptions} from '@docusaurus/plugin-content-pages';

import { FontaineTransform } from 'fontaine'

const config: Config = {
  title: 'Documentation o2switch',
  tagline: "Documentation de l'hébergeur web o2switch",
  favicon: '/img/misc/favicon-alt.ico',
  url: 'https://ignaciorevuelta.github.io',
  baseUrl: '/documentation/',
  trailingSlash: true,
  organizationName: 'ignaciorevuelta',
  projectName: 'documentation',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',
  onBrokenAnchors: 'warn',
  onDuplicateRoutes: 'throw',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'es', 'en'],
    localeConfigs: {
      fr: {
        label: 'Français',
        htmlLang: 'fr-FR',
        direction: 'ltr',
      },
      es: {
        label: 'Español',
        htmlLang: 'es-ES',
        direction: 'ltr',
      },
      en: {
        label: 'English',
        htmlLang: 'en-US',
        direction: 'ltr',
      },
    },
  },
  future: {
    experimental_faster: true,
    v4: true,
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          editUrl:
            'https://github.com/o2switchfr/documentation/edit/main/',
          routeBasePath: '/',
        } satisfies DocsOptions,
        blog: false,
        pages: {
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        } satisfies PageOptions,
        theme: {
          customCss: [
              './src/css/o2switch.scss',
              './src/css/sprite.css',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: ['docusaurus-theme-search-typesense'],
  themeConfig: {
    typesense: {
      typesenseCollectionName: 'faq',
      typesenseServerConfig: {
        nodes: [
          {
            host: 'search.o2swit.ch',
            port: 443,
            protocol: 'https',
          },
        ],
        apiKey: '4zufPSau0nNmhvcqnGOzR11UEbf18KYz',
      },
      // Optional: Typesense search parameters: https://typesense.org/docs/0.24.0/api/search.html#search-parameters
      typesenseSearchParameters: {},
      contextualSearch: true,
    },
    /* Not working as of now... 
    titleFormatter: ({ title, siteConfig }) => {
      return `${title}`;
    },
    */
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Documentation',
      style: 'dark',
      logo: {
        alt: 'o2switch',
        src: 'img/misc/o2switch-logo-dark-bg.svg',
      },
      items: [
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          type: 'html',
          value: '<a href="https://github.com/ignaciorevuelta/documentation" target="_blank" rel="noopener noreferrer nofollow" class="navbar__item navbar__link">GitHub</a>',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [],
      copyright: `<a class="footer__link-item" href="https://www.o2switch.fr" target="_blank">© ${new Date().getFullYear()} o2switch.fr - Tous droits réservés</a>`,
    },
    prism: {
      theme: prismThemes.github, // nightOwlLight oneLight vsLight
      darkTheme: prismThemes.palenight, // palenight nightOwl
      additionalLanguages: ['php', 'apacheconf', 'javascript', 'markup', 'css', 'ruby', 'http', 'git', 'bash', 'json', 'csv'],
    },
  } satisfies Preset.ThemeConfig,
  plugins: [
      'docusaurus-plugin-sass',
      // @link https://blog.logrocket.com/docusaurus-using-fontaine-reduce-cumulative-layout-shift/
      function fontainePlugin(_context, _options) {
        return {
          name: 'fontaine-plugin',
          configureWebpack(_config, _isServer) {
            return {
              plugins: [
                FontaineTransform.webpack({
                  fallbacks: [
                    'system-ui',
                    '-apple-system',
                    'BlinkMacSystemFont',
                    'Segoe UI',
                    'Roboto',
                    'Oxygen',
                    'Ubuntu',
                    'Cantarell',
                    'Open Sans',
                    'Helvetica Neue',
                    'sans-serif',
                  ],
                  resolvePath: (id) => '../fonts/' + id,
                }),
              ],
            };
          },
        };
      },
  ],
};

export default config;

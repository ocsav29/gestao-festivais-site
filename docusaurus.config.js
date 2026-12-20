
// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Gestão de Festivais',
  tagline: 'A solução digital para gerir festivais e eventos.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Endereço do site publicado
  url: 'https://ocsav29.github.io',
  baseUrl: '/gestao-festivais-site/',

  // Repositório GitHub
  organizationName: 'ocsav29',
  projectName: 'gestao-festivais-site',

  onBrokenLinks: 'throw',

  // Idioma do site
  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/ocsav29/gestao-festivais-site/edit/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/ocsav29/gestao-festivais-site/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      respectPrefersColorScheme: true,
    },

    // Menu superior
    navbar: {
      title: 'Gestão de Festivais',
      logo: {
        alt: 'Logótipo Gestão de Festivais',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentação',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },
        {
          to: '/equipa',
          label: 'Equipa',
          position: 'left',
        },
      ],
    },

    // Rodapé
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Projeto',
          items: [
            {
              label: 'Documentação',
              to: '/docs/intro',
            },
            {
              label: 'Blog',
              to: '/blog',
            },
          ],
        },
        {
          title: 'Repositório',
          items: [
            {
              label: 'Gestão de Festivais',
              href: 'https://github.com/ocsav29/gestao_de_festivais',
            },
            {
              label: 'Site TP3',
              href: 'https://github.com/ocsav29/gestao-festivais-site',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Gestão de Festivais. Desenvolvido pela equipa ADC.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;

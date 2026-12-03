import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import { ecStyleOverrides, ecThemes } from './src/styles/ec-theme.mjs';

const fase = [
  ['Fase 0 · Fondasi', 'fase-0-fondasi'],
  ['Fase 1 · Struktur Linear', 'fase-1-linear'],
  ['Fase 2 · Searching & Sorting', 'fase-2-search-sort'],
  ['Fase 3 · Backtracking', 'fase-3-backtracking'],
  ['Fase 4 · Tree', 'fase-4-tree'],
  ['Fase 5 · Graph', 'fase-5-graph'],
  ['Fase 6 · Greedy', 'fase-6-greedy'],
  ['Fase 7 · Dynamic Programming', 'fase-7-dp'],
  ['Fase 8 · Advanced', 'fase-8-advanced'],
  ['Fase 9 · Strategi', 'fase-9-strategi'],
];

export default defineConfig({
  site: 'https://petanihandal-ocr-services.hf.space',
  base: '/',
  integrations: [
    react(),
    starlight({
      title: 'DSA Dojo',
      description:
        'Belajar Data Structures & Algorithms dalam bahasa Indonesia, dengan kode Python dan TypeScript.',
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      components: {
        SiteTitle: './src/components/overrides/SiteTitle.astro',
        PageTitle: './src/components/overrides/PageTitle.astro',
        Sidebar: './src/components/overrides/Sidebar.astro',
      },
      expressiveCode: {
        themes: ecThemes,
        useStarlightUiThemeColors: false,
        styleOverrides: ecStyleOverrides,
      },
      defaultLocale: 'root',
      locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
      sidebar: [
        { label: 'Mulai di sini', slug: 'mulai-di-sini' },
        ...fase.map(([label, dir]) => ({
          label,
          collapsed: true,
          items: [{ autogenerate: { directory: dir } }],
        })),
        {
          label: 'Referensi',
          items: [
            { slug: 'roadmap' },
            { slug: 'cheatsheet' },
            { slug: 'toolkit' },
            { slug: 'pattern-finder' },
            { slug: 'playground' },
          ],
        },
      ],
    }),
  ],
});

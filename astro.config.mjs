// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://design.konundrm.cl',
  // Lets parallel builds use separate folders: KN_OUT_DIR=... npx astro build
  outDir: process.env.KN_OUT_DIR ?? './dist',
  cacheDir: process.env.KN_CACHE_DIR ?? './node_modules/.astro',
  integrations: [
    starlight({
      title: 'Konundrm Design System',
      description: 'Marca, fundamentos, componentes y plantillas de Konundrm.',
      locales: { root: { label: 'Español', lang: 'es' } },
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        alt: 'Konundrm',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#0B0F19' } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Konundrm-SpA/design-system' }],
      editLink: { baseUrl: 'https://github.com/Konundrm-SpA/design-system/edit/main/' },
      lastUpdated: true,
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource/montserrat/600.css',
        '@fontsource/montserrat/700.css',
        '@fontsource/montserrat/800.css',
        '@fontsource/jetbrains-mono/400.css',
        './src/styles/tokens.css',
        './src/styles/kn-ui.css',
        './src/styles/site.css',
      ],
      sidebar: [
        { label: 'Empezar', items: [{ autogenerate: { directory: 'empezar' } }] },
        { label: 'Marca', items: [{ autogenerate: { directory: 'marca' } }] },
        { label: 'Fundamentos', items: [{ autogenerate: { directory: 'fundamentos' } }] },
        { label: 'Componentes', items: [{ autogenerate: { directory: 'componentes' } }] },
        { label: 'Patrones y ejemplos', items: [{ autogenerate: { directory: 'patrones' } }] },
        { label: 'Documentos', items: [{ autogenerate: { directory: 'documentos' } }] },
        { label: 'Recursos', items: [{ autogenerate: { directory: 'recursos' } }] },
      ],
    }),
  ],
});

import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const sections = [
  ['快速开始', 'start'],
  ['Windows 桌面端', 'windows'],
  ['Android 移动端', 'android'],
  ['记录本与同步', 'sync'],
  ['帮助与社区', 'more'],
];

export default defineConfig({
  site: 'https://kahvia-d.github.io',
  base: '/IMAO-Docs/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [starlight({
    title: 'IMAO',
    favicon: '/imao.png',
    locales: { root: { label: '简体中文', lang: 'zh-CN' } },
    sidebar: sections.map(([label, directory]) => ({ label, items: [{ autogenerate: { directory } }] })),
    customCss: ['./src/styles/site.css'],
    components: {
      Header: './src/components/Header.astro',
      Hero: './src/components/Home.astro',
      ThemeProvider: './src/components/ThemeProvider.astro',
      MobileMenuFooter: './src/components/MenuFooter.astro',
    },
  })],
});

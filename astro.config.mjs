import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://jkamuse.github.io',
  base: '/ai-trading-notes',
  integrations: [
    starlight({
      title: 'Jason 的 AI 與交易研習',
      description: 'AI 工具實作與交易研習教材：課程簡介、學習目標與互動簡報連結。',
      defaultLocale: 'root',
      locales: {
        root: { label: '繁體中文', lang: 'zh-TW' },
      },
      sidebar: [
        {
          label: 'AI 工具實作',
          items: [
            { label: 'Muse 保障隱私與安全', slug: 'ai-tools/muse-privacy-security' },
            { label: 'Muse 影片製作', slug: 'ai-tools/muse-video' },
            { label: '台股選股小幫手', slug: 'ai-tools/taiwan-stock-screener' },
          ],
        },
        { label: '關於', slug: 'about' },
      ],
    }),
  ],
});

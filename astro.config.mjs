import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://velko.win',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => !/\/(get|404|connect\/[^/]+)\/$/.test(page),
  })],
  devToolbar: { enabled: false },
});

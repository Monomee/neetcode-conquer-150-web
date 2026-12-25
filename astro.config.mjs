import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://monomee.github.io',
  base: '/neetcode-conquer-150-web',
  trailingSlash: 'always',
  integrations: [mdx()],
});

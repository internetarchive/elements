import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import { readdirSync } from 'fs';
import path from 'path';

// Every page of the demo: the components page and the design system pages
// beside it.
const pages = readdirSync(__dirname).filter(f => f.endsWith('.html'));

// The pages link the docs and tokens they are built from, on GitHub at main.
// A pull request's preview links them at the pull request's branch instead,
// which GitHub Actions names in GITHUB_HEAD_REF, so a doc that hasn't merged
// yet still opens.
const ref = process.env.GITHUB_HEAD_REF || 'main';
const repoAtMain =
  /(github\.com\/internetarchive\/elements\/(?:blob|tree))\/main\//g;
const atRef = (text: string) =>
  text.replace(repoAtMain, (_, repo: string) => `${repo}/${ref}/`);
const linkDocsAtRef: Plugin = {
  name: 'link-docs-at-ref',
  apply: () => ref !== 'main',
  transformIndexHtml: atRef,
  transform(code) {
    const linked = atRef(code);
    return linked === code ? null : linked;
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [linkDocsAtRef],
  resolve: {
    alias: {
      '@src': path.resolve(__dirname, './src'),
      '@demo': path.resolve(__dirname, './demo'),
    },
  },
  build: {
    outDir: './ghpages',
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: Object.fromEntries(
        pages.map(page => [
          page.replace(/\.html$/, ''),
          path.resolve(__dirname, page),
        ]),
      ),
    },
  },
});

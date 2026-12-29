/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import path from 'path';
import { playwright } from '@vitest/browser-playwright';
import type { Plugin } from 'vite';

/**
 * Adds `/__test__/fail-once.js?id=<id>` to the dev server for the lazy-loader
 * retry test: the first request for an id is a 404 and every later one serves a
 * script that sets `window.otherService`.
 */
function failOnceScript(): Plugin {
  const seen = new Set<string>();
  return {
    name: 'fail-once-script',
    configureServer(server) {
      server.middlewares.use('/__test__/fail-once.js', (req, res) => {
        const id = new URL(req.url ?? '', 'http://localhost').searchParams.get(
          'id',
        );
        if (id && seen.has(id)) {
          res.setHeader('Content-Type', 'text/javascript');
          res.end(
            'window.otherService = { getResponse() { return "someotherresponse"; } }',
          );
          return;
        }
        if (id) seen.add(id);
        res.statusCode = 404;
        res.end('Not Found');
      });
    },
  };
}

/**
 * Adds `/__test__/never-finishes.gif` to the dev server for the image viewer's
 * slow-download test. It sends a whole 1x1 GIF but claims a much larger
 * `Content-Length` and then holds the response open, the way a very large file
 * looks partway through: the browser knows the image's size and can paint it,
 * but `load` never fires. The response is closed after a while so a stray
 * request can't keep the test server from shutting down.
 *
 * Also adds `/__test__/never-starts.gif`, which holds the response open before
 * sending any of the image.
 */
function neverFinishesImage(): Plugin {
  const gif = Buffer.from(
    'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
    'base64',
  );
  return {
    name: 'never-finishes-image',
    configureServer(server) {
      server.middlewares.use('/__test__/never-finishes.gif', (req, res) => {
        res.setHeader('Content-Type', 'image/gif');
        res.setHeader('Content-Length', String(gif.length + 1_000_000));
        res.setHeader('Cache-Control', 'no-store');
        res.write(gif);
        const timer = setTimeout(() => res.destroy(), 30_000);
        req.on('close', () => clearTimeout(timer));
      });
      // The same, but holding the response open before any of the image has
      // been sent: an image the browser has started on but can't paint yet.
      server.middlewares.use('/__test__/never-starts.gif', (req, res) => {
        res.setHeader('Content-Type', 'image/gif');
        res.setHeader('Content-Length', String(gif.length + 1_000_000));
        res.setHeader('Cache-Control', 'no-store');
        res.flushHeaders();
        const timer = setTimeout(() => res.destroy(), 30_000);
        req.on('close', () => clearTimeout(timer));
      });
    },
  };
}

const alias = {
  '@src': path.resolve(__dirname, './src'),
  '@demo': path.resolve(__dirname, './demo'),
};

// Recursive patterns, so a build or an install nested anywhere under the repo
// is skipped and not just the top-level one. `.claude` holds the worktrees,
// whose tests belong to whatever branch is checked out there.
const exclude = ['**/node_modules/**', '**/dist/**', '.claude/**'];

// https://vitejs.dev/config/
export default defineConfig({
  resolve: { alias },
  server: {
    proxy: {
      // archive.org only answers CORS for https://archive.org, so a story can't
      // read its endpoints from localhost. Under `pnpm run dev`, requests to
      // `/__archive__/...` are made by the dev server instead and get the real
      // answer. The proxy drops the browser's cookies, so the requests are
      // signed out and only public data comes back. The GitHub Pages build has
      // no server, so there the path is a 404.
      '/__archive__': {
        target: 'https://archive.org',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/__archive__/, ''),
        configure: proxy =>
          proxy.on('proxyReq', proxyReq => proxyReq.removeHeader('cookie')),
      },
    },
  },
  test: {
    coverage: {
      // Stories are demo scaffolding, not shipped code. A demo test loads one
      // to drive the element it wraps, which would otherwise pull the story
      // into the report and skew the numbers for the element itself.
      exclude: ['dist/**/*', '**/*-story.ts'],
      reporter: ['lcov', 'text-summary', 'html'],
      enabled: true,
    },
    watch: false,
    projects: [
      {
        // Element tests, run in a real browser.
        extends: true,
        plugins: [failOnceScript(), neverFinishesImage()],
        test: {
          name: 'browser',
          include: ['**/*.{test,spec}.?(c|m)[jt]s?(x)'],
          setupFiles: ['./support/root-font-size.ts'],
          exclude: [...exclude, '**/*.node.test.ts'],
          browser: {
            enabled: true,
            instances: [{ browser: 'chromium' }],
            headless: true,
            provider: playwright({
              launchOptions: {
                // Media elements refuse to play without a user gesture by
                // default, which no automated test can supply.
                args: ['--autoplay-policy=no-user-gesture-required'],
              },
            }),
          },
        },
      },
      {
        // Tests that need Node (the file system, Vite's build API). They run
        // against the built `dist`, so `pnpm test` builds first.
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: [
            'src/**/*.node.test.ts',
            'demo/**/*.node.test.ts',
            'eslint/**/*.node.test.ts',
          ],
          exclude,
        },
      },
    ],
  },
});

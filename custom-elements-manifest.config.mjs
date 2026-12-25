/**
 * The analyzer emits modules in whatever order the file system walk finishes,
 * so sort them to keep the committed manifest stable between runs.
 */
function sortModulesPlugin() {
  return {
    name: 'sort-modules',
    packageLinkPhase({ customElementsManifest }) {
      customElementsManifest.modules.sort((a, b) =>
        a.path < b.path ? -1 : a.path > b.path ? 1 : 0,
      );
    },
  };
}

export default {
  globs: ['src/elements/**/*.ts', 'src/labs/**/*.ts'],
  exclude: [
    '**/*.test.ts',
    '**/*-story.ts',
    '**/story-support/**',
    '**/test-helpers/**',
    '**/*.test-helpers.ts',
    '**/*.d.ts',
  ],
  outdir: '.',
  litelement: true,
  plugins: [sortModulesPlugin()],
};

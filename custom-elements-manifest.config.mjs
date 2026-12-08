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
};

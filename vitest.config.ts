import { defineConfig } from 'vitest/config';

/**
 * Unit-test config for the pure server-side logic (GraphQL client, slug,
 * fixtures). These tests mock `ofetch` and the JTL token provider, so they run
 * without Nuxt. `tsconfigRaw` bypasses the project tsconfig (which extends the
 * generated `./.nuxt/tsconfig.json`) so tests run without a prior `dev:prepare`.
 */
export default defineConfig({
  esbuild: { tsconfigRaw: '{}' },
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
});

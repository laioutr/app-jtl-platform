import type { CodegenConfig } from '@graphql-codegen/cli';

/**
 * Generates TypeScript types from the JTL ERP GraphQL SDL (committed as
 * `schema.graphql`, downloaded from
 * https://developer.jtl-software.com/api-reference/v2.1/graphql-schema.md).
 *
 * This runs fully offline against the local SDL — no JTL credentials required.
 * Output is git-ignored; regenerate with `pnpm codegen` after bumping the SDL.
 *
 * The hand-written operation typings in `src/runtime/server/graphql/operations`
 * keep the connector type-safe before/without a codegen run; switch the handlers
 * to the generated types here once you generate against a tenant-specific schema.
 */
const config: CodegenConfig = {
  schema: './schema.graphql',
  documents: ['src/runtime/server/graphql/operations/**/*.ts'],
  ignoreNoDocuments: true,
  generates: {
    'src/runtime/server/graphql/generated/index.ts': {
      plugins: ['typescript', 'typescript-operations'],
      config: {
        enumsAsTypes: true,
        skipTypename: true,
        scalars: { Decimal: 'number', DateTime: 'string', Long: 'number', UUID: 'string' },
      },
    },
  },
};

export default config;

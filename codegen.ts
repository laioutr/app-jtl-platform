import type { CodegenConfig } from '@graphql-codegen/cli';

/**
 * Generates TypeScript types from the JTL ERP GraphQL SDL (committed as
 * `schema.graphql`, downloaded from
 * https://developer.jtl-software.com/api-reference/v2.1/graphql-schema.md).
 *
 * This runs fully offline against the local SDL — no JTL credentials required.
 * The output (`src/runtime/server/graphql/generated`) is committed so the repo
 * type-checks without a codegen step; regenerate with `pnpm codegen` after
 * bumping the SDL (also run automatically on `prepack`).
 *
 * The connector's operation typings (`src/runtime/server/graphql/operations`)
 * consume these generated types directly — there are no hand-authored mirrors.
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

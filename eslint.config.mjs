import config from '@laioutr/eslint-config/nuxt-module';

// The GraphQL types are generated from `schema.graphql` (`pnpm codegen`) and
// committed; don't lint the generated output.
export default [...config, { ignores: ['src/runtime/server/graphql/generated/**'] }];

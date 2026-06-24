import srcModule from '../src/module';

export default defineNuxtConfig({
  modules: [
    srcModule,
    '@pinia/nuxt', // shown in devtools
    '@laioutr-core/frontend-core',
    '@laioutr-core/orchestr-devtools',
  ],
  // The JTL connection is server-only. Secrets come from the module options /
  // env (`JTL_CLIENT_ID`, `JTL_CLIENT_SECRET`, `JTL_TENANT_ID`); the client
  // factory resolves them from runtime config with an env fallback. With no
  // credentials the connector serves fixtures so the playground still renders.
  runtimeConfig: {
    'app-jtl-platform': {
      clientId: import.meta.env.JTL_CLIENT_ID,
      clientSecret: import.meta.env.JTL_CLIENT_SECRET,
      tenantId: import.meta.env.JTL_TENANT_ID,
      // graphqlUrl / tokenUrl default to the JTL cloud — override via env only if needed.
    },
  },
  // NOTE: to render a real storefront (page types / sections), fetch a project
  // config first:  npx @laioutr/cli project fetch-rc -p <org>/<project> -s <secret>
  // and add the `laioutr: { laioutrrc }` block (see app-actindo).
  devtools: { enabled: true },
  compatibilityDate: '2025-09-11',
});

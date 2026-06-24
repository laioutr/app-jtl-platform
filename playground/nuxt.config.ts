import srcModule from '../src/module';

export default defineNuxtConfig({
  modules: [
    srcModule,
    '@pinia/nuxt', // shown in devtools
    '@laioutr-core/frontend-core',
    '@laioutr-core/orchestr-devtools',
  ],
  // The JTL connection is server-only and comes from the project configuration:
  // `frontend-core` injects `laioutrrc.json` → `apps[].config` into the private
  // runtime config under the package name `@laioutr/app-jtl-platform`. There is
  // no env-based configuration.
  //
  // To run against a real tenant, fetch a project config and pass it through the
  // `laioutr` module option (as in app-actindo):
  //   npx @laioutr/cli project fetch-rc -p <org>/<project> -s <secret>
  //   laioutr: { laioutrrc: laioutrrc as any }
  //
  // With no project config / credentials, the connector serves fixtures so the
  // playground still renders products.
  devtools: { enabled: true },
  compatibilityDate: '2025-09-11',
});

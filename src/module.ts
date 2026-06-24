/* eslint-disable @typescript-eslint/no-empty-object-type */
import { addPlugin, addServerHandler, addServerImportsDir, addServerPlugin, createResolver, defineNuxtModule, installModule } from '@nuxt/kit';
import { defu } from 'defu';
import { registerLaioutrApp } from '@laioutr-core/kit';
import { name, version } from '../package.json';

/**
 * The module's options. Laioutr's `frontend-core` injects the project's
 * `apps[].config` (from `laioutrrc.json`) here, keyed by the package name. All
 * values are SECRET-bearing connection config for the JTL-Wawi ERP Cloud API
 * and live in the **private** runtime config only — never in the public config /
 * client bundle, never in env files.
 *
 * @see https://developer.jtl-software.com/guides/cloud-apps/using-platform-apis
 */
export interface ModuleOptions {
  /**
   * JTL ERP GraphQL endpoint.
   * @default 'https://api.jtl-cloud.com/erp/v2/graphql'
   */
  graphqlUrl: string;
  /**
   * OAuth2 token endpoint (client-credentials grant).
   * @default 'https://auth.jtl-cloud.com/oauth2/token'
   */
  tokenUrl: string;
  /** OAuth2 client id. Provided via the project's `laioutrrc.json` (`apps[].config`). */
  clientId: string;
  /** OAuth2 client secret. Provided via `laioutrrc.json`; server-only, never committed. */
  clientSecret: string;
  /**
   * Merchant tenant the requests are scoped to (sent as the `X-Tenant-ID`
   * header). Provided via `laioutrrc.json`.
   */
  tenantId: string;
  /** Optional OAuth2 scope. */
  scope: string;
}

/**
 * Public runtime config — intentionally empty so no credential can leak into
 * the client bundle. The JTL connection is server-only.
 */
export interface RuntimeConfigModulePublic {}

/** Private (server-only) runtime config — carries the JTL connection. */
export interface RuntimeConfigModulePrivate extends ModuleOptions {}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name,
    version,
    configKey: name, // configKey must match package name
  },
  defaults: {
    graphqlUrl: 'https://api.jtl-cloud.com/erp/v2/graphql',
    tokenUrl: 'https://auth.jtl-cloud.com/oauth2/token',
    clientId: '',
    clientSecret: '',
    tenantId: '',
    scope: '',
  },
  async setup(_options, nuxt) {
    const { resolve } = createResolver(import.meta.url);
    const resolveRuntimeModule = (path: string) => resolve('./runtime', path);

    nuxt.options.build.transpile.push(resolve('./runtime'));

    // Private runtime config: holds the JTL connection incl. the OAuth secret.
    // Server-only — never merged into the public config below.
    nuxt.options.runtimeConfig[name] = defu(nuxt.options.runtimeConfig[name] as Parameters<typeof defu>[0], _options);
    // Public runtime config: deliberately carries no module options so the
    // client secret cannot leak into the client bundle.
    nuxt.options.runtimeConfig.public[name] = defu(nuxt.options.runtimeConfig.public[name] as Parameters<typeof defu>[0], {});

    // Expose the server-side JTL client (`useJtlClient`) as a Nitro auto-import
    // for use in server routes and Orchestr handlers.
    addServerImportsDir(resolveRuntimeModule('server/client'));

    // Connectivity smoke-test: GET /api/jtl-health → token + GraphQL round-trip.
    addServerHandler({
      route: '/api/jtl-health',
      method: 'get',
      handler: resolveRuntimeModule('server/api/jtl-health.get'),
    });

    // Read-only listing/search probe: GET /api/jtl-items?q=&limit=&offset=
    // → JTL items (live GraphQL when configured, fixtures otherwise). Lets the
    // playground render real products end-to-end without a storefront project.
    addServerHandler({
      route: '/api/jtl-items',
      method: 'get',
      handler: resolveRuntimeModule('server/api/jtl-items.get'),
    });

    // Ensure zod gets the platform fix before any Orchestr handler runs.
    addServerPlugin(resolveRuntimeModule('server/orchestr/plugins/zodFix'));

    await registerLaioutrApp({
      name,
      version,
      orchestrDirs: [resolveRuntimeModule('server/orchestr')],
      sections: [resolveRuntimeModule('app/sections')],
      blocks: [resolveRuntimeModule('app/blocks')],
    });

    // Keep client-side app plugins tree-shake-safe (none yet — placeholder for
    // page-type registration once PDP/PLP routing is wired in a follow-up).
    void addPlugin;

    // Install peer-dependency modules only on the prepare step so auto-imports
    // and import aliases resolve.
    if (nuxt.options._prepare) {
      await installModule('@laioutr-core/frontend-core');
      await installModule('@laioutr-core/orchestr');
    }
  },
});

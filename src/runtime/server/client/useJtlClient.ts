import { createJtlClient, type JtlClient } from './jtlClient';
import { DEFAULT_GRAPHQL_URL, DEFAULT_TOKEN_URL } from '../const';
import { useRuntimeConfig } from '#imports';
import type { H3Event } from 'h3';

/**
 * Runtime-config slice this module owns. The key mirrors the module `configKey`
 * (the package name). Kept local so this runtime util does not import the
 * build-time module definition.
 */
interface JtlRuntimeConfig {
  graphqlUrl?: string;
  tokenUrl?: string;
  clientId?: string;
  clientSecret?: string;
  tenantId?: string;
  scope?: string;
}

/**
 * Build an authenticated {@link JtlClient} from the server runtime config.
 * Auto-imported in Nitro (server routes, Orchestr handlers).
 *
 * Secrets are read from the **private** runtime config, each with an env
 * fallback so they can be injected per deployment without rebuilding (the
 * hyphenated module config key does not map cleanly to a `NUXT_*` env var, so we
 * resolve the secrets explicitly here). Nothing here ever reaches the client.
 *
 * @param event - current H3 request event, so per-request runtime-config
 *   overrides are respected. Omit only outside a request (e.g. on startup).
 */
export function useJtlClient(event?: H3Event): JtlClient {
  const config = useRuntimeConfig(event)['app-jtl-platform'] as JtlRuntimeConfig | undefined;

  return createJtlClient({
    graphqlUrl: config?.graphqlUrl || process.env.JTL_GRAPHQL_URL || DEFAULT_GRAPHQL_URL,
    tokenUrl: config?.tokenUrl || process.env.JTL_TOKEN_URL || DEFAULT_TOKEN_URL,
    clientId: config?.clientId || process.env.JTL_CLIENT_ID || '',
    clientSecret: config?.clientSecret || process.env.JTL_CLIENT_SECRET || '',
    tenantId: config?.tenantId || process.env.JTL_TENANT_ID || '',
    scope: config?.scope || process.env.JTL_SCOPE || undefined,
  });
}

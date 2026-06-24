import { createJtlClient, type JtlClient } from './jtlClient';
import { DEFAULT_GRAPHQL_URL, DEFAULT_TOKEN_URL, MODULE_CONFIG_KEY } from '../const';
import { useRuntimeConfig } from '#imports';
import type { H3Event } from 'h3';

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
 * All values come from the project configuration (`laioutrrc.json` →
 * `apps[].config`), surfaced in **private** runtime config under the package
 * name. Nothing is read from the environment and nothing reaches the client.
 * The endpoint URLs fall back to the JTL cloud defaults when omitted.
 *
 * @param event - current H3 request event, so per-request runtime-config
 *   overrides are respected. Omit only outside a request (e.g. on startup).
 */
export function useJtlClient(event?: H3Event): JtlClient {
  const config = (useRuntimeConfig(event)[MODULE_CONFIG_KEY] ?? {}) as JtlRuntimeConfig;

  return createJtlClient({
    graphqlUrl: config.graphqlUrl || DEFAULT_GRAPHQL_URL,
    tokenUrl: config.tokenUrl || DEFAULT_TOKEN_URL,
    clientId: config.clientId || '',
    clientSecret: config.clientSecret || '',
    tenantId: config.tenantId || '',
    scope: config.scope || undefined,
  });
}

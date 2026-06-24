import { defineOrchestr } from '#imports';
import { useJtlClient } from '../client/useJtlClient';

/**
 * Orchestr middleware for the JTL connector. Builds the request-scoped JTL
 * client once and exposes it as `context.client` to every handler, alongside the
 * per-request locale/currency from `clientEnv`.
 */
export const defineJtl = defineOrchestr
  .meta({
    app: 'jtl-platform',
    label: 'JTL Platform',
  })
  .extendRequest(async ({ event, clientEnv }) => {
    return {
      context: {
        client: useJtlClient(event),
        locale: clientEnv.locale,
        currency: clientEnv.currency,
      },
    };
  });

export const defineJtlQuery = defineJtl.queryHandler;
export const defineJtlLink = defineJtl.linkHandler;
export const defineJtlComponentResolver = defineJtl.componentResolver;
export const defineJtlQueryTemplateProvider = defineJtl.queryTemplateProvider;

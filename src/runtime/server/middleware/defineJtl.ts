import { defineOrchestr } from '#imports';
import { name } from '../../../../package.json';
import { useJtlClient } from '../client/useJtlClient';

/**
 * Orchestr middleware for the JTL connector. Builds the request-scoped JTL
 * client once and exposes it as `context.client` to every handler, alongside the
 * per-request locale/currency from `clientEnv`.
 */
export const defineJtl = defineOrchestr
  .meta({
    app: name, // == package.json `name`
    label: 'JTL Platform',
    logoUrl: '/app-jtl-platform/jtl-logo.svg',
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

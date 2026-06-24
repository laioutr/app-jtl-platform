// The module's config key — equals the npm package name (keep in sync with
// package.json `name`). Laioutr's frontend-core injects `laioutrrc.apps[].config`
// into private runtime config under this key; the client reads it back here, and
// `globalExtensions.ts` types it. Single source of truth for the namespace.
export const MODULE_CONFIG_KEY = '@laioutr/app-jtl-platform';

// Default JTL cloud endpoints (overridable via the project config).
export const DEFAULT_GRAPHQL_URL = 'https://api.jtl-cloud.com/erp/v2/graphql';
export const DEFAULT_TOKEN_URL = 'https://auth.jtl-cloud.com/oauth2/token';

// Storefront fallbacks. JTL-Wawi prices are maintained per company/currency;
// the connector forwards the request currency and falls back to EUR.
export const DEFAULT_CURRENCY = 'EUR';
export const DEFAULT_LOCALE = 'de-DE';

// GraphQL page size for listing/search. The JTL best-practices guide recommends
// 10–50; the schema caps a single slice at 500.
export const ITEMS_PAGE_SIZE = 48;

// Refresh the OAuth token this many seconds before its `exp` (best-practices:
// "refresh 60 seconds early" to avoid mid-request expiry).
export const TOKEN_RENEW_BEFORE_EXPIRY_S = 60;

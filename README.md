# JTL Platform App for Laioutr

A [Laioutr](https://laioutr.com) App that integrates the **JTL Platform**
(JTL‑Wawi ERP Cloud) into the Laioutr platform as a storefront commerce data
source — products (items), prices, manufacturers (brands) and categories.

The app talks to JTL through the **native JTL ERP GraphQL API** and exposes its
data to the storefront through [Orchestr](https://docs.laioutr.io) handlers.
Modelled on `app-actindo`.

## How it works

JTL‑Wawi is an ERP. Its cloud exposes a GraphQL API for business data, which the
connector consumes read‑only and maps onto the Laioutr canonical components.

- **Transport** — native GraphQL at `POST https://api.jtl-cloud.com/erp/v2/graphql`.
- **Auth** — OAuth2 **client‑credentials**: `POST https://auth.jtl-cloud.com/oauth2/token`
  → Bearer JWT. The token is cached and renewed 60 s before expiry. Every request
  carries `Authorization: Bearer …` and `X-Tenant-ID: <tenant>`.
- **Direction** — read‑only. The app consumes JTL data for rendering; it does not
  write back.
- **Security** — the client id / secret / tenant live in the **private** runtime
  config only (server‑side). Nothing reaches the client bundle.

This design follows the JTL guides:
[Using Platform APIs](https://developer.jtl-software.com/guides/cloud-apps/using-platform-apis),
[Best practices](https://developer.jtl-software.com/guides/cloud-apps/best-practices),
[Error handling](https://developer.jtl-software.com/guides/essentials/common-patterns/error-handling),
[Pagination](https://developer.jtl-software.com/guides/essentials/common-patterns/pagination),
[GraphQL conventions](https://developer.jtl-software.com/guides/essentials/common-patterns/graphql-conventions).

### Why GraphQL (and not `@jtl-software/cloud-apps-core` or the REST SDK)

- `@jtl-software/cloud-apps-core` is an **iframe AppBridge** (apps embedded *in*
  the JTL UI) — not a data client.
- `@jtl-software/cloud-apps-rest-sdk` can only read a single item by GUID
  (`items.byId`, untyped) — no listing/search. The connector therefore does not
  depend on it; OAuth client‑credentials are handled by a small in‑house
  [`tokenManager`](src/runtime/server/client/tokenManager.ts).
- The native GraphQL API provides listing, full‑text search, categories,
  manufacturers, item detail (incl. images), variants and SEO — the right fit.

### Data the connector provides (this base version)

| Resource | Operation |
| --- | --- |
| **Products (items)** | listing + full‑text search via `QueryItems` (search term, `where`, cursor pagination) |
| **Connectivity** | OAuth + GraphQL round‑trip health check |

Mapped onto canonical `Product` components: `ProductBase` (name, derived slug),
`ProductDescription`, `ProductInfo`, `ProductBrand` (manufacturer),
`ProductPrices` (gross). Storefront fields the ERP list node lacks (media, real
`urlPath`, SEO) degrade to empty and are wired from `GetItemById` in a follow‑up.

## Endpoints (for local verification)

- `GET /api/jtl-health` — token + GraphQL round‑trip. `200` ok, `503` not‑live.
- `GET /api/jtl-items?q=&limit=&offset=` — listing/search; raw JTL items as JSON.

When no credentials are configured both fall back to **in‑repo fixtures**, so the
playground renders products end‑to‑end without a live tenant.

## Quick Setup

Create `.npmrc` from `.npmrc.config` and fill `NPM_LAIOUTR_TOKEN` (from your
[project settings](https://cockpit.laioutr.cloud/o/_/p/_/settings)).

```bash
pnpm i
pnpm dev:prepare
pnpm dev            # playground at http://localhost:3000
```

Configure the JTL connection through the **project config** (`laioutrrc.json` →
`apps[].config`). Laioutr's `frontend-core` injects it into **private** runtime
config under the package name `@laioutr/app-jtl-platform`. **No env files.**

```json
{
  "apps": [
    {
      "name": "@laioutr/app-jtl-platform",
      "version": "latest",
      "config": {
        "clientId": "your-oauth-client-id",
        "clientSecret": "your-oauth-client-secret",
        "tenantId": "your-tenant-id"
      }
    }
  ]
}
```

`laioutrrc.json` carries project secrets and is **not** committed (gitignored).
Without it, the connector serves fixtures. Fetch a project config for local dev:

```bash
npx @laioutr/cli project fetch-rc -p <org>/<project> -s <secret>
# then add `laioutr: { laioutrrc }` in playground/nuxt.config.ts (see app-actindo)
```

## GraphQL types (codegen)

The JTL ERP SDL is committed as [`schema.graphql`](./schema.graphql) (from
`developer.jtl-software.com/api-reference/v2.1/graphql-schema`). Generate types
offline — no credentials needed:

```bash
pnpm codegen   # → src/runtime/server/graphql/generated (git-ignored)
```

Until then, hand‑authored typings in `src/runtime/server/graphql/types.ts` keep
the connector type‑safe.

## Testing

```bash
pnpm test       # unit tests: token manager, GraphQL client, slug, fixtures
```

## Project layout

```
src/
  module.ts                         Nuxt module (private runtime config, handlers)
  runtime/server/
    client/jtlClient.ts             GraphQL client: auth, retries, error handling
    client/tokenManager.ts          OAuth2 client-credentials token cache (+ 401 refresh)
    client/useJtlClient.ts          request-scoped client from runtime config
    graphql/operations/items.ts     QueryItems operation + result types
    graphql/types.ts                hand-authored SDL subset (until codegen)
    queries/items.ts                searchItems (live GraphQL or fixtures)
    jtl-helper/mapProduct.ts        JTL item → canonical Product
    jtl-helper/slug.ts              pure slug helpers
    jtl-helper/fixtures.ts          fixture items + search
    middleware/defineJtl.ts         Orchestr middleware (context.client)
    orchestr/product/*.ts           ProductSearchQuery + Product resolver
    api/jtl-health.get.ts           connectivity check
    api/jtl-items.get.ts            listing/search probe
codegen.ts                          graphql-codegen config (offline, from schema.graphql)
schema.graphql                      committed JTL ERP GraphQL SDL (v2.1)
```

## Follow-ups (out of scope for the base version)

- Item detail (`GetItemById`) → images, real `urlPath` slug, SEO, variations.
- Category tree (`QueryCategories`) → navigation + PLP; manufacturers → brands.
- True cursor pagination (carry `pageInfo.endCursor`) instead of offset bridging.
- Batch‑by‑id resolver fetch (`where: { id: { in } }`) for cache‑restore paths.
- Caching strategy + page‑type registration (PDP/PLP routing).

## License

MIT

# Changelog

All notable changes to `@laioutr/app-jtl-platform` are documented here. The
format follows [Changesets](https://github.com/changesets/changesets); releases
are generated on merge to `main`.

## Unreleased

### Added — JTL Platform connector (walking skeleton)

- Nuxt module that binds JTL‑Wawi ERP Cloud data into a Laioutr storefront via
  the native JTL **GraphQL** API.
- Server‑side GraphQL client (`useJtlClient`) with OAuth2 client‑credentials
  token caching (`X-Tenant-ID` scoping), GraphQL‑body error handling, a single
  401 token refresh, and 429/5xx exponential backoff with jitter.
- Orchestr handlers: `ProductSearchQuery` (listing + full‑text search over
  `QueryItems`) → canonical `Product` resolver.
- `GET /api/jtl-health` and `GET /api/jtl-items` probes; in‑repo fixtures so the
  connector renders without a live tenant.
- `@graphql-codegen` setup against the committed JTL SDL (`schema.graphql`).

Implements the discovery idea LAIOUTR‑125 / delivery story DEV‑368.

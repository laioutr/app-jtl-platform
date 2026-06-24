---
"@laioutr/app-jtl-platform": minor
---

Initial JTL Platform connector (walking skeleton): Nuxt module that binds JTL-Wawi
ERP Cloud data into a Laioutr storefront via the native JTL GraphQL API.

- Server-side, OAuth2 client-credentials authenticated GraphQL client
  (`useJtlClient`) with token caching, `X-Tenant-ID` scoping, GraphQL-error
  handling and 429/5xx backoff.
- Orchestr handlers: connection health check + product search/listing
  (`QueryItems`) mapped onto the canonical `Product` components.
- `@graphql-codegen` setup against the committed JTL SDL (`schema.graphql`).

import { defineEventHandler, getQuery } from '#imports';
import { useJtlClient } from '../client/useJtlClient';
import { searchItems } from '../queries/items';
import { ITEMS_PAGE_SIZE } from '../const';

/**
 * Read-only listing/search probe over JTL items.
 *
 *   GET /api/jtl-items?q=shirt&limit=12&offset=0
 *
 * Returns the raw JTL item nodes (live GraphQL when configured, fixtures
 * otherwise) so the connector can be exercised end-to-end without a storefront
 * project. The canonical `Product` mapping is exercised by the Orchestr resolver.
 */
export default defineEventHandler(async (event) => {
  const q = getQuery(event);
  const limit = clamp(toInt(q.limit, ITEMS_PAGE_SIZE), 1, 50);
  const offset = Math.max(0, toInt(q.offset, 0));
  const searchTerm = typeof q.q === 'string' ? q.q : undefined;

  const client = useJtlClient(event);
  const page = await searchItems(client, { searchTerm, limit, offset });

  return {
    source: client.configured ? 'jtl-graphql' : 'fixtures',
    searchTerm: searchTerm ?? null,
    ...page,
  };
});

const toInt = (value: unknown, fallback: number): number => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.trunc(n) : fallback;
};

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

/**
 * Item catalog calls against the JTL ERP GraphQL API.
 *
 * Thin wrappers over {@link JtlClient.request} — no canonical mapping (that
 * lives in `../jtl-helper/mapProduct`). When the client is not configured (no
 * credentials), the calls fall back to in-repo fixtures so the connector renders
 * end-to-end without a live tenant (DEV-368 fixture-backed, live-ready).
 *
 * @see https://developer.jtl-software.com/guides/essentials/common-patterns/pagination
 */
import type { JtlClient } from '../client/jtlClient';
import { QUERY_ITEMS, QUERY_ITEMS_OPERATION_NAME, type QueryItemsResult, type QueryItemsVariables } from '../graphql/operations/items';
import type { JtlItemListItem, JtlItemSearchField } from '../graphql/types';
import { fixtureSearchItems } from '../jtl-helper/fixtures';

export interface SearchItemsParams {
  /** Free-text search term. Empty/undefined → plain listing. */
  searchTerm?: string;
  /** Search fields to match `searchTerm` against. @default ['NAME'] */
  searchField?: JtlItemSearchField[];
  limit: number;
  offset: number;
}

export interface ItemsPage {
  items: JtlItemListItem[];
  total: number;
}

/**
 * Listing / full-text search → a page of items.
 *
 * The canonical listing contract is offset-based while JTL is cursor-based; this
 * skeleton bridges it by fetching `offset + limit` items and slicing. For deep
 * listings switch to true cursor paging (carry `pageInfo.endCursor`) — tracked
 * as a follow-up.
 */
export async function searchItems(client: JtlClient, params: SearchItemsParams): Promise<ItemsPage> {
  if (!client.configured) {
    return fixtureSearchItems(params);
  }

  const first = Math.max(1, params.offset + params.limit);
  const variables: QueryItemsVariables = {
    first,
    searchTerm: params.searchTerm?.trim() || undefined,
    searchField: params.searchField ?? ['NAME'],
  };

  const data = await client.request<QueryItemsResult>(QUERY_ITEMS, variables as Record<string, unknown>, QUERY_ITEMS_OPERATION_NAME);

  const nodes = data.QueryItems?.nodes ?? [];
  const items = nodes.slice(params.offset, params.offset + params.limit);
  return { items, total: data.QueryItems?.totalCount ?? items.length };
}

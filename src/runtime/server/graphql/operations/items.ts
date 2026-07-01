import type { ItemSearchField, JtlQueryItemsQuery, JtlQueryItemsQueryVariables } from '../generated';

/**
 * Listing / full-text search over JTL items. `searchTerm` + `searchField` drive
 * the built-in search; `first`/`after` drive cursor pagination. Selects only the
 * fields the canonical `Product` mapping needs (best-practices: request only
 * what you render).
 *
 * @see https://developer.jtl-software.com/guides/essentials/common-patterns/pagination
 */
export const QUERY_ITEMS = /* GraphQL */ `
  query JtlQueryItems($first: Int, $after: String, $searchTerm: String, $searchField: [ItemSearchField!]) {
    QueryItems(first: $first, after: $after, searchTerm: $searchTerm, searchField: $searchField) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        sku
        name
        description
        shortDescription
        gtin
        manufacturerName
        salesPriceGross
        salesPriceNet
        suggestedRetailPrice
        stockAvailable
        isActive
        isNew
        isTopItem
      }
    }
  }
`;

export const QUERY_ITEMS_OPERATION_NAME = 'JtlQueryItems';

/** Variables for {@link QUERY_ITEMS} — generated from the SDL by `pnpm codegen`. */
export type QueryItemsVariables = JtlQueryItemsQueryVariables;

/** Result of {@link QUERY_ITEMS} — generated from the SDL by `pnpm codegen`. */
export type QueryItemsResult = JtlQueryItemsQuery;

/** A single item node as selected by {@link QUERY_ITEMS}. */
export type JtlItemNode = NonNullable<NonNullable<JtlQueryItemsQuery['QueryItems']>['nodes']>[number];

export type { ItemSearchField };

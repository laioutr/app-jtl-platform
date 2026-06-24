/**
 * Hand-authored typings for the subset of the JTL ERP GraphQL schema this
 * connector consumes. They mirror the published SDL (`schema.graphql`) so the
 * handlers are type-safe before/without a codegen run.
 *
 * Run `pnpm codegen` to (re)generate the full typed schema from the SDL into
 * `./generated`; switch the operations below to those types once you generate
 * against a tenant-specific schema.
 *
 * @see https://developer.jtl-software.com/api-reference/v2.1/graphql-schema
 */

/** Search fields accepted by `QueryItems(searchField: [ItemSearchField!])`. */
export type JtlItemSearchField =
  | 'ITEM_NUMBER'
  | 'GTIN'
  | 'MANUFACTURER_NUMBER'
  | 'UPC'
  | 'ISBN'
  | 'NAME'
  | 'CONTAINER_GTIN'
  | 'ASIN'
  | 'SUPPLIER_ITEM_NUMBER'
  | 'CONTAINER_UPC'
  | 'FNSKU'
  | 'JFSKU'
  | 'SUBSET_NUMBER'
  | 'META_KEYWORDS';

/**
 * Subset of the `ItemListItem` node returned by `QueryItems`. Field nullability
 * follows the SDL (`name` is nullable; `salesPrice*` are non-null Decimals).
 */
export interface JtlItemListItem {
  id: string;
  sku: string;
  name?: string | null;
  description?: string | null;
  shortDescription?: string | null;
  gtin?: string | null;
  manufacturerName?: string | null;
  salesPriceGross: number;
  salesPriceNet: number;
  suggestedRetailPrice?: number | null;
  stockAvailable?: number | null;
  isActive?: boolean | null;
  isNew?: boolean | null;
  isTopItem?: boolean | null;
}

/** Relay-style page info on every list connection. */
export interface JtlPageInfo {
  hasNextPage: boolean;
  endCursor?: string | null;
}

/** `QueryItemsConnection`. */
export interface JtlItemsConnection {
  totalCount: number;
  pageInfo: JtlPageInfo;
  nodes: JtlItemListItem[];
}

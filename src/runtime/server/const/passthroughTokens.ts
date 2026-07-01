import { createPassthroughToken } from '#imports';
import type { JtlItemNode } from '../graphql/operations/items';

/**
 * JTL items fetched by a query handler (search / listing), forwarded to the
 * `Product` component resolver so it does not re-query the GraphQL API. Empty on
 * cross-app composition or cache restore — the resolver falls back to a fetch.
 */
export const productsFragmentToken = createPassthroughToken<JtlItemNode[]>('jtl-platform/productsFragment');

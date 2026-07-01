import { ProductSearchQuery } from '@laioutr-core/canonical-types/ecommerce';
import { productsFragmentToken } from '../../const/passthroughTokens';
import { defineJtlQuery } from '../../middleware/defineJtl';
import { searchItems } from '../../queries/items';

/**
 * Product listing + full-text search → a page of product ids. Drives JTL's
 * `QueryItems` search; an empty query yields a plain listing. The fetched items
 * are forwarded to the `Product` resolver via passthrough so it does not
 * re-query. Facets/sortings are not exposed by the JTL list node (follow-up).
 */
export default defineJtlQuery({
  implements: ProductSearchQuery,
  run: async ({ input, pagination, context, passthrough }) => {
    const page = await searchItems(context.client, {
      searchTerm: input.query,
      searchField: ['NAME'],
      limit: pagination.limit,
      offset: pagination.offset,
    });

    passthrough.set(productsFragmentToken, page.items);

    return {
      ids: page.items.map((item) => item.id),
      total: page.total,
    };
  },
});

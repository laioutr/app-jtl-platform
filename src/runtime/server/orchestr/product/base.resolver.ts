import { ProductBase, ProductBrand, ProductDescription, ProductInfo, ProductPrices } from '@laioutr-core/canonical-types/entity/product';
import { DEFAULT_CURRENCY } from '../../const';
import { productsFragmentToken } from '../../const/passthroughTokens';
import { defineJtlComponentResolver } from '../../middleware/defineJtl';
import { generateProductComponents } from '../../jtl-helper/mapProduct';

/**
 * Hydrates `Product` entities from the JTL items forwarded by a query handler
 * via passthrough. The JTL ERP API has no batch-by-id item read, so cache-restore
 * / cross-app composition (empty passthrough) degrades to no components for the
 * affected ids — a follow-up can add a `where: { id: { in } }` batch fetch.
 */
export default defineJtlComponentResolver({
  label: 'JTL Product Connector',
  entityType: 'Product',
  provides: [ProductBase, ProductDescription, ProductInfo, ProductBrand, ProductPrices],
  resolve: async ({ context, passthrough }) => {
    const items = passthrough.get(productsFragmentToken) ?? [];
    return {
      entities: generateProductComponents(items, context.currency || DEFAULT_CURRENCY),
    };
  },
});

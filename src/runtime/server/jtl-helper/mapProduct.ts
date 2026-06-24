import { $entity } from '#imports';
import { ProductBase, ProductBrand, ProductDescription, ProductInfo, ProductPrices } from '@laioutr-core/canonical-types/entity/product';
import type { JtlItemListItem } from '../graphql/types';
import { toSlug } from './slug';

/**
 * Map JTL items into canonical `Product` component slices.
 *
 * JTL-Wawi is an ERP, so only a subset of storefront data is present on the
 * `ItemListItem`: name, description(s), gross/net price, manufacturer (brand),
 * SKU/GTIN. Absent storefront concepts degrade to their conventional empty
 * canonical shape:
 * - `slug` is derived from name + SKU (the list node carries no `urlPath`;
 *   enrich from `GetItemById.urlPath` in a follow-up).
 * - media/cover is empty (images live on the item detail; follow-up).
 *
 * Component bodies are lazy so Orchestr only computes what the frontend requests.
 */
export const generateProductComponents = (items: JtlItemListItem[], currency: string) => items.map((item) => generateProductComponent(item, currency));

const generateProductComponent = (item: JtlItemListItem, currency: string) => {
  const name = item.name ?? item.sku;
  const brand = item.manufacturerName ?? undefined;

  return $entity([ProductBase, ProductDescription, ProductInfo, ProductBrand, ProductPrices], {
    id: item.id,

    base: () => ({
      name,
      slug: toSlug(name, item.sku),
    }),

    description: () => ({ html: item.description ?? '' }),

    info: () => ({
      cover: { type: 'image', sources: [] },
      shortDescription: item.shortDescription ?? undefined,
      brand,
    }),

    brand: () => ({ name: brand }),

    prices: () => ({
      price: { amount: item.salesPriceGross ?? 0, currency },
      isOnSale: false,
      isStartingFrom: false,
    }),
  });
};

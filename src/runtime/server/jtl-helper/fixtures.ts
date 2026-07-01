/**
 * In-repo JTL item fixtures, shaped exactly like the `QueryItems` `ItemListItem`
 * nodes. They let the connector render products end-to-end without a live JTL
 * tenant; once credentials are configured the queries hit the real GraphQL API
 * and these are never used.
 */
import type { JtlItemNode } from '../graphql/operations/items';
import type { ItemsPage, SearchItemsParams } from '../queries/items';

export const FIXTURE_ITEMS: JtlItemNode[] = [
  {
    id: '0bd7a1f0-0001-4a00-9000-000000000001',
    sku: 'JTL-TS-001',
    name: 'Bio-Baumwoll T-Shirt "Hamburg"',
    description: '<p>Klassisches Rundhals-T-Shirt aus 100% Bio-Baumwolle, fair produziert.</p>',
    shortDescription: 'Rundhals-T-Shirt aus Bio-Baumwolle',
    gtin: '4006381333931',
    manufacturerName: 'Nordstoff',
    salesPriceGross: 29.9,
    salesPriceNet: 25.13,
    suggestedRetailPrice: 34.9,
    stockAvailable: 142,
    isActive: true,
    isNew: true,
    isTopItem: false,
  },
  {
    id: '0bd7a1f0-0002-4a00-9000-000000000002',
    sku: 'JTL-HOOD-014',
    name: 'Premium Hoodie "Elbe" anthrazit',
    description: '<p>Schwerer Premium-Hoodie, 380 g/m², mit Kängurutasche und gefütterter Kapuze.</p>',
    shortDescription: 'Schwerer Premium-Hoodie, 380 g/m²',
    gtin: '4006381333948',
    manufacturerName: 'Nordstoff',
    salesPriceGross: 69.95,
    salesPriceNet: 58.78,
    suggestedRetailPrice: 79.95,
    stockAvailable: 38,
    isActive: true,
    isNew: false,
    isTopItem: true,
  },
  {
    id: '0bd7a1f0-0003-4a00-9000-000000000003',
    sku: 'JTL-MUG-225',
    name: 'Emaille-Becher "Leuchtturm" 350ml',
    description: '<p>Robuster Emaille-Becher, spülmaschinenfest, 350 ml Fassungsvermögen.</p>',
    shortDescription: 'Emaille-Becher, 350 ml',
    gtin: '4006381333955',
    manufacturerName: 'Küste & Co.',
    salesPriceGross: 14.5,
    salesPriceNet: 12.18,
    suggestedRetailPrice: 16.9,
    stockAvailable: 0,
    isActive: true,
    isNew: false,
    isTopItem: false,
  },
];

/** Filter + paginate the fixtures the same way the live `searchItems` does. */
export function fixtureSearchItems(params: SearchItemsParams): ItemsPage {
  const term = params.searchTerm?.trim().toLowerCase();
  const matched = term
    ? FIXTURE_ITEMS.filter((item) => `${item.name ?? ''} ${item.sku} ${item.gtin ?? ''}`.toLowerCase().includes(term))
    : FIXTURE_ITEMS;

  return {
    items: matched.slice(params.offset, params.offset + params.limit),
    total: matched.length,
  };
}

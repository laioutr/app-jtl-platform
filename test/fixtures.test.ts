import { describe, expect, it } from 'vitest';
import { FIXTURE_ITEMS, fixtureSearchItems } from '../src/runtime/server/jtl-helper/fixtures';

describe('fixtureSearchItems', () => {
  it('returns the full catalog (paginated) without a search term', () => {
    const page = fixtureSearchItems({ limit: 50, offset: 0 });
    expect(page.total).toBe(FIXTURE_ITEMS.length);
    expect(page.items).toHaveLength(FIXTURE_ITEMS.length);
  });

  it('filters case-insensitively by name / sku / gtin', () => {
    const page = fixtureSearchItems({ searchTerm: 'hoodie', limit: 50, offset: 0 });
    expect(page.total).toBe(1);
    expect(page.items[0]!.sku).toBe('JTL-HOOD-014');
  });

  it('matches on SKU too', () => {
    const page = fixtureSearchItems({ searchTerm: 'jtl-mug', limit: 50, offset: 0 });
    expect(page.items[0]!.sku).toBe('JTL-MUG-225');
  });

  it('applies limit + offset, keeping total at the match count', () => {
    const page = fixtureSearchItems({ limit: 1, offset: 1 });
    expect(page.total).toBe(FIXTURE_ITEMS.length);
    expect(page.items).toHaveLength(1);
    expect(page.items[0]!.id).toBe(FIXTURE_ITEMS[1]!.id);
  });
});

import { describe, expect, it } from 'vitest';
import { slugify, toSlug } from '../src/runtime/server/jtl-helper/slug';

describe('slugify', () => {
  it('lowercases and hyphenates', () => {
    expect(slugify('Premium Hoodie Elbe')).toBe('premium-hoodie-elbe');
  });

  it('strips diacritics', () => {
    expect(slugify('Café Crème')).toBe('cafe-creme');
  });

  it('trims leading/trailing separators and collapses runs', () => {
    expect(slugify('  ++Hallo  Welt!! ')).toBe('hallo-welt');
  });
});

describe('toSlug', () => {
  it('combines name and sku for uniqueness', () => {
    expect(toSlug('Bio T-Shirt Hamburg', 'JTL-TS-001')).toBe('bio-t-shirt-hamburg-jtl-ts-001');
  });

  it('falls back to the sku when the name is empty', () => {
    expect(toSlug('', 'JTL-TS-001')).toBe('jtl-ts-001');
  });

  it('does not duplicate when name and sku slugify equally', () => {
    expect(toSlug('ABC', 'abc')).toBe('abc');
  });

  it('never returns an empty slug', () => {
    expect(toSlug('', '')).toBe('item');
  });
});

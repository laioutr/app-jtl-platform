/**
 * URL-slug helpers. Pure and dependency-free so they are unit-testable in
 * isolation (no Nuxt / canonical-types resolution).
 *
 * JTL-Wawi item list nodes carry no storefront `urlPath`, so the connector
 * derives a slug from the item name plus its SKU (for uniqueness). When the item
 * detail's `urlPath` is wired in later, prefer that over the derived slug.
 */

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip combining diacritics
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Build a stable, URL-safe slug from the item name plus its SKU. */
export const toSlug = (name: string, sku: string): string => {
  const base = slugify(name);
  const suffix = slugify(sku);
  if (suffix && base && base !== suffix) return `${base}-${suffix}`;
  return base || suffix || 'item';
};

<script setup lang="ts">
interface JtlItem {
  id: string;
  sku: string;
  name?: string | null;
  shortDescription?: string | null;
  manufacturerName?: string | null;
  salesPriceGross: number;
  stockAvailable?: number | null;
  isNew?: boolean | null;
  isTopItem?: boolean | null;
}

const q = ref('');
const { data: health } = await useFetch('/api/jtl-health');
const { data: products, status } = await useFetch<{ source: string; total: number; items: JtlItem[] }>('/api/jtl-items', {
  query: { q, limit: 12 },
});

const eur = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
</script>

<template>
  <main style="max-width: 1040px; margin: 0 auto; padding: 24px; font-family: system-ui, sans-serif">
    <h1>JTL Platform connector</h1>

    <p :style="{ color: health?.ok ? 'green' : '#b00' }">
      Connection: <strong>{{ health?.ok ? 'OK (live GraphQL)' : 'not live' }}</strong>
      <span v-if="!health?.ok"> — serving fixtures{{ health?.error ? ` (${health.error})` : '' }}</span>
    </p>

    <input v-model="q" placeholder="Produkte suchen (z. B. shirt) …" style="width: 100%; padding: 8px; margin: 12px 0" />
    <p>Source: <code>{{ products?.source }}</code> · {{ products?.total ?? 0 }} Treffer · {{ status }}</p>

    <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px">
      <li v-for="item in products?.items ?? []" :key="item.id" style="border: 1px solid #e2e2e2; border-radius: 8px; padding: 14px">
        <div style="display: flex; gap: 6px; margin-bottom: 6px">
          <span v-if="item.isNew" style="font-size: 11px; background: #e7f5ff; color: #0b6; padding: 2px 6px; border-radius: 4px">NEU</span>
          <span v-if="item.isTopItem" style="font-size: 11px; background: #fff3bf; padding: 2px 6px; border-radius: 4px">TOP</span>
        </div>
        <strong>{{ item.name ?? item.sku }}</strong>
        <p v-if="item.manufacturerName" style="margin: 4px 0; color: #666; font-size: 13px">{{ item.manufacturerName }}</p>
        <p style="margin: 8px 0 4px; font-size: 18px">{{ eur.format(item.salesPriceGross) }}</p>
        <p style="margin: 0; font-size: 12px; color: #888">
          SKU {{ item.sku }} · {{ (item.stockAvailable ?? 0) > 0 ? `${item.stockAvailable} auf Lager` : 'nicht verfügbar' }}
        </p>
      </li>
    </ul>
  </main>
</template>

<script setup lang="ts">
import { UList } from '@uilo/kit-list';

const items = [
  { key: 'a', title: 'App A', description: 'A loading list item' },
  { key: 'b', title: 'App B', description: 'A loading list item' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">Loading</h3>
      <UList :items="items" loading :loading-rows="3" />
    </section>
    <section class="demo-section">
      <h3 class="demo-title">Empty</h3>
      <UList :items="[]">
        <template #empty>
          <span class="demo-empty">
            <strong>No items yet</strong>
            <span>Items will appear here once created</span>
          </span>
        </template>
      </UList>
    </section>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-section {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
}

.demo-empty strong {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

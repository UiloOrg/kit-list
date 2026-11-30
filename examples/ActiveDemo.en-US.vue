<script setup lang="ts">
import { computed, ref } from 'vue';

import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'overview',
    title: 'Overview',
    description: 'Usage, alerts and recent activity',
    icon: '◆',
    arrow: true,
  },
  {
    key: 'members',
    title: 'Members',
    description: 'Team roles and permissions',
    icon: '●',
    arrow: true,
  },
  {
    key: 'billing',
    title: 'Billing',
    description: 'Plans, invoices and payment methods',
    icon: '◇',
    arrow: true,
  },
];

const activeKey = ref('overview');
const activeTitle = computed(
  () => items.find((item) => item.key === activeKey.value)?.title ?? activeKey.value,
);
</script>

<template>
  <div class="demo-stack">
    <UList v-model:active-key="activeKey" :items="items" />
    <p class="demo-hint">Active: {{ activeTitle }}</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue';

import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  { key: 'overview', title: '概览', description: '用量、告警与最近活动', icon: '◆', arrow: true },
  { key: 'members', title: '成员', description: '团队角色与权限', icon: '●', arrow: true },
  { key: 'billing', title: '账单', description: '套餐、发票与支付方式', icon: '◇', arrow: true },
];

const activeKey = ref('overview');
const activeTitle = computed(
  () => items.find((item) => item.key === activeKey.value)?.title ?? activeKey.value,
);
</script>

<template>
  <div class="demo-stack">
    <UList v-model:active-key="activeKey" :items="items" />
    <p class="demo-hint">当前选中：{{ activeTitle }}</p>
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

<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

import type { Emits, ListItem, Props, Slots } from './list.types';

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  bordered: true,
});
const emit = defineEmits<Emits>();
const size = useComponentSize(props, ['sm', 'md']);
defineSlots<Slots>();

const select = (item: ListItem): void => {
  if (item.disabled) return;
  emit('select', item.key);
};
</script>

<template>
  <ul class="u-list" :class="[`u-list--${size}`, { 'is-bordered': bordered }]">
    <li
      v-for="(item, index) in items"
      :key="item.key"
      class="u-list__item"
      :class="{ 'is-disabled': item.disabled }"
      @click="select(item)"
    >
      <slot name="item" :item="item" :index="index">
        <span class="u-list__label">{{ item.label }}</span>
        <span v-if="item.description" class="u-list__description">{{ item.description }}</span>
      </slot>
    </li>
  </ul>
</template>

<style scoped>
.u-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.u-list__item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
}

:where(.u-list.is-bordered) .u-list__item + .u-list__item {
  border-top: 1px solid var(--uilo-color-border-default);
}

.u-list__item:hover:where(:not(.is-disabled)) {
  background: var(--uilo-color-bg-subtle);
}

.u-list__item.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-list--sm .u-list__item {
  padding: var(--uilo-space-2);
}

.u-list__description {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>

<script setup lang="ts">
import { ref } from 'vue';

import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  { key: 'a', title: '项目 A' },
  { key: 'b', title: '项目 B' },
  { key: 'c', title: '项目 C', disabled: true },
  { key: 'd', title: '项目 D', href: '#list-coverage-link' },
];
const activeKey = ref('a');
const events = ref<string[]>([]);

const onSelect = (key: string): void => {
  events.value.push(`select:${key}`);
};

const onActiveChange = (key: string): void => {
  events.value.push(`active:${key}`);
};

const setActive = (): void => {
  activeKey.value = 'b';
};
</script>

<template>
  <div id="list-coverage">
    <UList
      :items="items"
      :active-key="activeKey"
      @select="onSelect"
      @active-change="onActiveChange"
    />
    <button id="list-set-active" type="button" @click="setActive">切换激活</button>
    <p id="list-events">{{ events.join(',') }}</p>
  </div>
</template>

<script setup lang="ts">
import { UList } from '@uilo/kit-list';

const items = [
  { key: 'a', label: '第一项', description: '说明文字' },
  { key: 'b', label: '第二项' },
];
</script>

<template>
  <UList :items="items" />
</template>

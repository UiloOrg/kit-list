<script setup lang="ts">
import { UList } from '@uilo/kit-list';

const items = [
  { key: 'a', label: 'First', description: 'Description' },
  { key: 'b', label: 'Second' },
];
</script>

<template>
  <UList :items="items" />
</template>

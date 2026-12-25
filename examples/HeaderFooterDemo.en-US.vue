<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'create',
    title: 'Create app',
    description: 'Start from a template or blank project',
    icon: '+',
    arrow: true,
  },
  {
    key: 'invite',
    title: 'Invite members',
    description: 'Add people by email or invite link',
    icon: '◎',
    arrow: true,
  },
  {
    key: 'docs',
    title: 'Read the docs',
    description: 'Learn the integration and release flow',
    icon: '#',
    arrow: true,
  },
];
</script>

<template>
  <UList :items="items" size="md">
    <template #header>Quick actions</template>
    <template #footer>{{ items.length }} items</template>
  </UList>
</template>

<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'profile',
    title: 'Account profile',
    description: 'Avatar, nickname and contact details',
    icon: '◆',
    value: 'Complete',
    arrow: true,
  },
  {
    key: 'security',
    title: 'Security',
    description: 'Password, two-factor authentication and devices',
    icon: '●',
    extra: 'Check',
    arrow: true,
  },
  {
    key: 'help',
    title: 'Help center',
    description: 'Read the integration and release docs',
    icon: '?',
    href: '#list-link-demo',
    arrow: true,
  },
  {
    key: 'archive',
    title: 'Archived projects',
    description: 'Archived apps are read-only',
    icon: '◇',
    value: '3',
    disabled: true,
  },
];
</script>

<template>
  <div id="list-link-demo">
    <UList :items="items" />
  </div>
</template>

<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'create',
    title: '创建应用',
    description: '从模板或空白项目开始',
    icon: '＋',
    arrow: true,
  },
  {
    key: 'invite',
    title: '邀请成员',
    description: '通过邮箱或邀请链接加入',
    icon: '◎',
    arrow: true,
  },
  {
    key: 'docs',
    title: '查看文档',
    description: '快速了解接入与发布流程',
    icon: '＃',
    arrow: true,
  },
];
</script>

<template>
  <UList :items="items" size="md">
    <template #header>快捷入口</template>
    <template #footer>共 {{ items.length }} 项</template>
  </UList>
</template>

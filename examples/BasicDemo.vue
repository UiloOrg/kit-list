<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'profile',
    title: '账户资料',
    description: '头像、昵称与联系方式',
    icon: '◆',
    value: '已完善',
    arrow: true,
  },
  {
    key: 'security',
    title: '安全设置',
    description: '密码、双重验证与登录设备',
    icon: '●',
    extra: '建议检查',
    arrow: true,
  },
  {
    key: 'help',
    title: '帮助中心',
    description: '查看接入与发布文档',
    icon: '?',
    href: '#list-link-demo',
    arrow: true,
  },
  {
    key: 'archive',
    title: '归档项目',
    description: '已归档的应用不可操作',
    icon: '◇',
    value: '3 个',
    disabled: true,
  },
];
</script>

<template>
  <div id="list-link-demo">
    <UList :items="items" />
  </div>
</template>

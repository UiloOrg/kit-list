# UList List

English | [简体中文](https://github.com/UiloOrg/kit-list/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Vertically arranged content list.

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-list](https://github.com/UiloOrg/kit-list)

## Install

```bash
pnpm add @uilo/kit-list
```

## Usage

```vue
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
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop        | Type           | Default | Description               |
| ----------- | -------------- | ------- | ------------------------- |
| `items?`    | `ListItem[]`   | `—`     | List items.               |
| `bordered?` | `boolean`      | `true`  | Whether to show dividers. |
| `size?`     | `'sm' \| 'md'` | `'md'`  | Size.                     |

### Events

| Event    | Payload                               | Description                      |
| -------- | ------------------------------------- | -------------------------------- |
| `select` | `[key: string]`                       | Emitted when an item is clicked. |
| `click`  | `[item: ListItem, event: MouseEvent]` | —                                |

### Slots

| Slot     | Payload                             | Description            |
| -------- | ----------------------------------- | ---------------------- |
| `item`   | `item: ListItem`<br>`index: number` | Custom item rendering. |
| `prefix` | `item: ListItem`<br>`index: number` | —                      |
| `suffix` | `item: ListItem`<br>`index: number` | —                      |
| `value`  | `item: ListItem`<br>`index: number` | —                      |

### Type definitions

#### `ListItem`

列表项。

| Field          | Type      | Default | Description                      |
| -------------- | --------- | ------- | -------------------------------- |
| `key`          | `string`  | `—`     | 唯一键。                         |
| `title?`       | `string`  | `—`     | 主标题；未传时回退 label。       |
| `label?`       | `string`  | `—`     | 主文本（兼容旧用法）。           |
| `value?`       | `string`  | `—`     | 右侧值。                         |
| `icon?`        | `string`  | `—`     | 左侧图标文本。                   |
| `arrow?`       | `boolean` | `—`     | 是否显示右侧箭头。               |
| `href?`        | `string`  | `—`     | 链接地址；提供时整项可键盘激活。 |
| `description?` | `string`  | `—`     | 说明文本。                       |
| `extra?`       | `string`  | `—`     | 附加信息。                       |
| `disabled?`    | `boolean` | `false` | 是否禁用。                       |

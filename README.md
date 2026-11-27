# UList List

English | [简体中文](https://github.com/UiloOrg/kit-list/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Vertically arranged content list.

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-list](https://github.com/UiloOrg/kit-list)
- Documentation：[uilo.dev/components/list](https://uilo.dev/components/list)

## Install

```bash
pnpm add @uilo/kit-list
```

## Usage

```ts
import { UList } from '@uilo/kit-list';
```

## Examples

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

List item.

| Field          | Type      | Default | Description                                                     |
| -------------- | --------- | ------- | --------------------------------------------------------------- |
| `key`          | `string`  | `—`     | Unique key.                                                     |
| `title?`       | `string`  | `—`     | Primary title; falls back to `label`.                           |
| `label?`       | `string`  | `—`     | Primary text (legacy).                                          |
| `value?`       | `string`  | `—`     | Right-side value.                                               |
| `icon?`        | `string`  | `—`     | Left icon text.                                                 |
| `arrow?`       | `boolean` | `—`     | Whether to show the right arrow.                                |
| `href?`        | `string`  | `—`     | Link URL; the whole item is keyboard-activatable when provided. |
| `description?` | `string`  | `—`     | Description text.                                               |
| `extra?`       | `string`  | `—`     | Extra info.                                                     |
| `disabled?`    | `boolean` | `false` | Whether disabled.                                               |

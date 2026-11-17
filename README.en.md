# UList List

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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

| Prop        | Type         | Default | Description               |
| ----------- | ------------ | ------- | ------------------------- |
| `items?`    | `ListItem[]` | `—`     | List items.               |
| `bordered?` | `boolean`    | `true`  | Whether to show dividers. |
| `size?`     | `'sm'        | 'md'`   | `'md'`                    | Size. |

### Events

| Event    | Payload                               | Description                      |
| -------- | ------------------------------------- | -------------------------------- |
| `select` | `[key: string]`                       | Emitted when an item is clicked. |
| `click`  | `[item: ListItem, event: MouseEvent]` | —                                |

### Slots

| Slot     | Description            |
| -------- | ---------------------- |
| `item`   | Custom item rendering. |
| `prefix` | —                      |
| `suffix` | —                      |
| `value`  | —                      |

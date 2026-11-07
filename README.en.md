# UList List

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Vertically arranged content list.

- Category：Data Display
- Since：0.1.0
- Docs：[list](../../../docs/en/components/list.md)

## Install

```bash
pnpm add @uilo/kit-list
```

Import styles：

```ts
import '@uilo/kit-list/style.css';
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

## API

### Props

| Prop        | Type         | Default | Description               |
| ----------- | ------------ | ------- | ------------------------- |
| `items?`    | `ListItem[]` | `—`     | List items.               |
| `bordered?` | `boolean`    | `true`  | Whether to show dividers. |
| `size?`     | `'sm'        | 'md'`   | `'md'`                    | Size. |

### Events

| Event    | Payload         | Description                      |
| -------- | --------------- | -------------------------------- |
| `select` | `[key: string]` | Emitted when an item is clicked. |

### Slots

| Slot   | Description            |
| ------ | ---------------------- |
| `item` | Custom item rendering. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage

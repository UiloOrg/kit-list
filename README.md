# UList 列表

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

纵向排列的内容列表。

- 分类：数据展示
- 起始版本：0.1.0
- 文档：[list](../../../docs/components/list.md)

## 安装

```bash
pnpm add @uilo/kit-list
```

按需引入样式：

```ts
import '@uilo/kit-list/style.css';
```

## 使用

```vue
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
```

## API

### 属性

| 属性        | 类型         | 默认值 | 说明             |
| ----------- | ------------ | ------ | ---------------- |
| `items?`    | `ListItem[]` | `—`    | 列表项。         |
| `bordered?` | `boolean`    | `true` | 是否显示分隔线。 |
| `size?`     | `'sm'        | 'md'`  | `'md'`           | 尺寸。 |

### 事件

| 事件     | 参数            | 说明         |
| -------- | --------------- | ------------ |
| `select` | `[key: string]` | 点击列表项。 |

### 插槽

| 插槽   | 说明           |
| ------ | -------------- |
| `item` | 自定义项渲染。 |

## 示例

- `BasicDemo.vue`：基础用法

# UList 列表

[English](https://github.com/UiloOrg/kit-list/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

纵向排列的内容列表。

- 分类：数据展示
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-list](https://github.com/UiloOrg/kit-list)
- 文档：[uilo.dev/zh-CN/components/list](https://uilo.dev/zh-CN/components/list)

## 安装

```bash
pnpm add @uilo/kit-list
```

## 使用

```ts
import { UList } from '@uilo/kit-list';
```

## 示例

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

| 属性        | 类型           | 默认值 | 说明             |
| ----------- | -------------- | ------ | ---------------- |
| `items?`    | `ListItem[]`   | `—`    | 列表项。         |
| `bordered?` | `boolean`      | `true` | 是否显示分隔线。 |
| `size?`     | `'sm' \| 'md'` | `'md'` | 尺寸。           |

### 事件

| 事件     | 参数                                  | 说明                       |
| -------- | ------------------------------------- | -------------------------- |
| `select` | `[key: string]`                       | 点击列表项。               |
| `click`  | `[item: ListItem, event: MouseEvent]` | 点击列表项（含原始事件）。 |

### 插槽

| 插槽     | 参数                                | 说明           |
| -------- | ----------------------------------- | -------------- |
| `item`   | `item: ListItem`<br>`index: number` | 自定义项渲染。 |
| `prefix` | `item: ListItem`<br>`index: number` | 前缀区域。     |
| `suffix` | `item: ListItem`<br>`index: number` | 后缀区域。     |
| `value`  | `item: ListItem`<br>`index: number` | 右侧值区域。   |

### 类型定义

#### `ListItem`

列表项。

| 字段           | 类型      | 默认值  | 说明                             |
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

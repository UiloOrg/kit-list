<script lang="ts">
/**
 * 列表项。
 * @en List item.
 */
export interface ListItem {
  /**
   * 唯一键。
   * @en Unique key.
   */
  key: string;
  /**
   * 主标题；未传时回退 label。
   * @en Primary title; falls back to `label`.
   */
  title?: string;
  /**
   * 主文本（兼容旧用法）。
   * @en Primary text (legacy).
   */
  label?: string;
  /**
   * 右侧值。
   * @en Right-side value.
   */
  value?: string;
  /**
   * 左侧图标文本。
   * @en Left icon text.
   */
  icon?: string;
  /**
   * 是否显示右侧箭头。
   * @en Whether to show the right arrow.
   */
  arrow?: boolean;
  /**
   * 链接地址；提供时整项可键盘激活。
   * @en Link URL; the whole item is keyboard-activatable when provided.
   */
  href?: string;
  /**
   * 说明文本。
   * @en Description text.
   */
  description?: string;
  /**
   * 附加信息。
   * @en Extra info.
   */
  extra?: string;
  /**
   * 是否禁用。
   * @en Whether disabled.
   * @default false
   */
  disabled?: boolean;
}

/** 列表属性。 */
export interface Props {
  /**
   * 列表项。
   * @en List item.
   */
  items?: ListItem[];
  /**
   * 是否显示分隔线。
   * @default true
   */
  bordered?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md';
}

/** 列表事件。 */
export interface Emits {
  /** 点击列表项。 */
  select: [key: string];
  /** 点击列表项（含原始事件）。 */
  click: [item: ListItem, event: MouseEvent];
}

/** 列表插槽。 */
export interface Slots {
  /** 自定义项渲染。 */
  item: (props: { item: ListItem; index: number }) => unknown;
  /** 前缀区域。 */
  prefix?: (props: { item: ListItem; index: number }) => unknown;
  /** 后缀区域。 */
  suffix?: (props: { item: ListItem; index: number }) => unknown;
  /** 右侧值区域。 */
  value?: (props: { item: ListItem; index: number }) => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  bordered: true,
});
const emit = defineEmits<Emits>();
const size = useComponentSize(props, ['sm', 'md']);
defineSlots<Slots>();

const select = (item: ListItem, event: MouseEvent): void => {
  if (item.disabled) return;
  emit('click', item, event);
  emit('select', item.key);
};

const title = (item: ListItem): string | undefined => item.title ?? item.label;
</script>

<template>
  <ul class="u-list" :class="[`u-list--${size}`, { 'is-bordered': bordered }]">
    <li
      v-for="(item, index) in items"
      :key="item.key"
      class="u-list__item"
      :class="{ 'is-disabled': item.disabled }"
      @click="select(item, $event)"
    >
      <slot name="item" :item="item" :index="index">
        <slot name="prefix" :item="item" :index="index" />
        <span v-if="item.icon" class="u-list__icon">{{ item.icon }}</span>
        <span class="u-list__content">
          <span class="u-list__label">{{ title(item) }}</span>
          <span v-if="item.description" class="u-list__description">{{ item.description }}</span>
        </span>
        <slot name="value" :item="item" :index="index">
          <span v-if="item.value" class="u-list__value">{{ item.value }}</span>
        </slot>
        <span v-if="item.extra" class="u-list__extra">{{ item.extra }}</span>
        <a
          v-if="item.href"
          class="u-list__link"
          :href="item.href"
          :aria-label="title(item)"
          @click.stop
        />
        <span v-if="item.arrow" class="u-list__arrow" aria-hidden="true">›</span>
        <slot name="suffix" :item="item" :index="index" />
      </slot>
    </li>
  </ul>
</template>

<style scoped>
.u-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.u-list__item {
  position: relative;
  display: flex;
  gap: var(--uilo-space-2);
  align-items: center;
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
}

:where(.u-list.is-bordered) .u-list__item + .u-list__item {
  border-top: 1px solid var(--uilo-color-border-default);
}

.u-list__item:hover:where(:not(.is-disabled)) {
  background: var(--uilo-color-bg-subtle);
}

.u-list__item.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-list--sm .u-list__item {
  padding: var(--uilo-space-2);
}

.u-list__description {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.u-list__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-list__icon,
.u-list__arrow {
  flex-shrink: 0;
  color: var(--uilo-color-text-muted);
}

.u-list__value,
.u-list__extra {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.u-list__link {
  position: absolute;
  inset: 0;
}
</style>

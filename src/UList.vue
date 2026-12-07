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
   * @en List items.
   */
  items?: ListItem[];
  /**
   * 是否显示分隔线。
   * @default true
   */
  bordered?: boolean;
  /**
   * 是否显示分隔线；与 bordered 同时生效。
   * @default true
   * @en Whether to show dividers; works together with `bordered`.
   */
  split?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 当前激活项 key；传入时受控。
   * @en Active item key; controlled when provided.
   */
  activeKey?: string;
  /**
   * 默认激活项 key。
   * @en Default active item key.
   */
  defaultActiveKey?: string;
  /**
   * 加载中。
   * @default false
   * @en Whether the list is loading.
   */
  loading?: boolean;
  /**
   * 加载骨架行数。
   * @default 3
   * @en Number of skeleton rows while loading.
   */
  loadingRows?: number;
  /**
   * 空数据文案。
   * @en Empty text; defaults to the current locale text.
   */
  emptyText?: string;
}

/** 列表事件。 */
export interface Emits {
  /** 点击列表项。 */
  select: [key: string];
  /** 点击列表项（含原始事件）。 */
  click: [item: ListItem, event: MouseEvent];
  /** 激活项变化。 */
  'update:activeKey': [key: string];
  /** 激活项变化。 */
  'active-change': [key: string];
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
  /** 列表头部。 */
  header?: () => unknown;
  /** 列表底部。 */
  footer?: () => unknown;
  /** 自定义空状态。 */
  empty?: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { computed, ref, useSlots, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  items: () => [],
  bordered: true,
  split: true,
  defaultActiveKey: '',
  loading: false,
  loadingRows: 3,
  emptyText: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UList', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UList');
const { locale } = useUiloLocale();
const slots = useSlots();
defineSlots<Slots>();

const innerActiveKey = ref(props.defaultActiveKey);
watch(
  () => props.activeKey,
  (value) => {
    if (value !== undefined) innerActiveKey.value = value;
  },
);
const resolvedActiveKey = computed(() => props.activeKey ?? innerActiveKey.value);

const select = (item: ListItem, event?: MouseEvent): void => {
  if (item.disabled) return;
  if (event) emit('click', item, event);
  if (resolvedActiveKey.value !== item.key) {
    if (props.activeKey === undefined) innerActiveKey.value = item.key;
    emit('update:activeKey', item.key);
    emit('active-change', item.key);
  }
  emit('select', item.key);
};

const onKeydown = (item: ListItem, event: KeyboardEvent): void => {
  if (item.disabled || item.href) return;
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  select(item);
};

const title = (item: ListItem): string | undefined => item.title ?? item.label;
const skeletonRowCount = computed(() => Math.max(1, Math.floor(props.loadingRows)));
</script>

<template>
  <ul
    class="u-list"
    :class="[
      `u-list--${resolvedSize}`,
      { 'is-bordered': bordered, 'is-split': split, 'is-loading': loading },
    ]"
    v-bind="loading ? { 'aria-busy': 'true' } : {}"
  >
    <li v-if="slots.header" class="u-list__header">
      <slot name="header" />
    </li>
    <li v-if="loading" class="u-list__status" role="status">{{ locale.common.loading }}</li>
    <template v-if="loading">
      <li
        v-for="index in skeletonRowCount"
        :key="`skeleton-${index}`"
        class="u-list__item u-list__skeleton"
        aria-hidden="true"
      >
        <span class="u-list__skeleton-icon" />
        <span class="u-list__content">
          <span class="u-list__skeleton-bar" />
          <span class="u-list__skeleton-bar u-list__skeleton-bar--short" />
        </span>
      </li>
    </template>
    <li v-else-if="items.length === 0" class="u-list__empty">
      <slot name="empty">{{ emptyText || locale.common.empty }}</slot>
    </li>
    <template v-else>
      <li
        v-for="(item, index) in items"
        :key="item.key"
        class="u-list__item"
        :class="{
          'is-disabled': item.disabled,
          'is-active': resolvedActiveKey === item.key,
          'is-clickable': !item.href,
        }"
        :tabindex="item.disabled || item.href ? undefined : 0"
        :aria-disabled="item.disabled ? 'true' : undefined"
        :aria-current="resolvedActiveKey === item.key ? 'true' : undefined"
        @click="select(item, $event)"
        @keydown="onKeydown(item, $event)"
      >
        <slot name="item" :item="item" :index="index">
          <slot name="prefix" :item="item" :index="index" />
          <span v-if="item.icon" class="u-list__icon" aria-hidden="true">{{ item.icon }}</span>
          <span class="u-list__content">
            <span class="u-list__label">{{ title(item) }}</span>
            <span v-if="item.description" class="u-list__description">{{ item.description }}</span>
          </span>
          <slot name="value" :item="item" :index="index">
            <span v-if="item.value" class="u-list__value">{{ item.value }}</span>
          </slot>
          <span v-if="item.extra" class="u-list__extra">{{ item.extra }}</span>
          <a
            v-if="item.href && !item.disabled"
            class="u-list__link"
            :href="item.href"
            :aria-label="title(item)"
            @click.stop
          />
          <span v-if="item.arrow" class="u-list__arrow" aria-hidden="true">›</span>
          <slot name="suffix" :item="item" :index="index" />
        </slot>
      </li>
    </template>
    <li v-if="slots.footer" class="u-list__footer">
      <slot name="footer" />
    </li>
  </ul>
</template>

<style scoped>
.u-list {
  position: relative;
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

:where(.u-list.is-bordered.is-split) .u-list__item + .u-list__item {
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-list__item:hover:where(:not(.is-disabled)) {
  background: var(--uilo-color-bg-subtle);
}

.u-list__item.is-active {
  background: var(--uilo-color-action-subtle);
}

.u-list__item.is-active .u-list__label {
  color: var(--uilo-color-action-subtle-fg);
  font-weight: var(--uilo-font-weight-medium);
}

.u-list__item:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-action-primary);
  outline-offset: calc(-1 * var(--uilo-focus-ring-offset));
}

.u-list__item.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-list--sm .u-list__item {
  padding: var(--uilo-space-2);
}

.u-list--lg .u-list__item {
  padding: var(--uilo-space-4);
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

.u-list__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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

.u-list__header,
.u-list__footer {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.u-list__header {
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-list__footer {
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-list__empty {
  padding: var(--uilo-space-8);
  color: var(--uilo-color-text-muted);
  text-align: center;
}

.u-list__status {
  position: absolute;
  width: var(--uilo-size-1);
  height: var(--uilo-size-1);
  overflow: hidden;
  clip-path: inset(50%);
}

.u-list__skeleton {
  cursor: default;
}

.u-list__skeleton-icon {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  flex-shrink: 0;
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-full);
  animation: u-list-pulse 1.4s ease-in-out infinite;
}

.u-list__skeleton-bar {
  width: 70%;
  height: var(--uilo-size-12);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-sm);
  animation: u-list-pulse 1.4s ease-in-out infinite;
}

.u-list__skeleton-bar--short {
  width: 40%;
}

@keyframes u-list-pulse {
  0%,
  100% {
    opacity: 0.45;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-list__skeleton-icon,
  .u-list__skeleton-bar {
    animation: none;
  }
}
</style>

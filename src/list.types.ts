/** 列表项。 */
export interface ListItem {
  /** 唯一键。 */
  key: string;
  /** 主标题；未传时回退 label。 */
  title?: string;
  /** 主文本（兼容旧用法）。 */
  label?: string;
  /** 右侧值。 */
  value?: string;
  /** 左侧图标文本。 */
  icon?: string;
  /** 是否显示右侧箭头。 */
  arrow?: boolean;
  /** 链接地址；提供时整项可键盘激活。 */
  href?: string;
  /** 说明文本。 */
  description?: string;
  /** 附加信息。 */
  extra?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
}

/** 列表属性。 */
export interface Props {
  /** 列表项。 */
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

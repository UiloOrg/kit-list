/** 列表项。 */
export interface ListItem {
  /** 唯一键。 */
  key: string;
  /** 主文本。 */
  label?: string;
  /** 说明文本。 */
  description?: string;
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
}

/** 列表插槽。 */
export interface Slots {
  /** 自定义项渲染。 */
  item: (props: { item: ListItem; index: number }) => unknown;
}

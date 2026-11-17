import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UList } from '../src';

const items = [
  { key: 'a', label: 'A' },
  { key: 'b', label: 'B', disabled: true },
];

describe('UList', () => {
  it('渲染全部项', () => {
    const wrapper = mount(UList, { props: { items } });
    expect(wrapper.findAll('.u-list__item')).toHaveLength(2);
  });

  it('点击可用项回传 key 与事件', async () => {
    const wrapper = mount(UList, { props: { items } });
    await wrapper.findAll('.u-list__item')[0]!.trigger('click');
    expect(wrapper.emitted('select')?.[0]).toEqual(['a']);
    expect(wrapper.emitted('click')?.[0]?.[0]).toMatchObject({ key: 'a' });
  });

  it('渲染 title/value/icon/arrow/extra 与链接', () => {
    const wrapper = mount(UList, {
      props: {
        items: [
          {
            key: 'a',
            title: '主标题',
            value: '值',
            icon: '★',
            arrow: true,
            extra: '附注',
            href: '/docs',
          },
        ],
      },
    });
    expect(wrapper.find('.u-list__label').text()).toBe('主标题');
    expect(wrapper.find('.u-list__value').text()).toBe('值');
    expect(wrapper.find('.u-list__icon').text()).toBe('★');
    expect(wrapper.find('.u-list__extra').text()).toBe('附注');
    expect(wrapper.find('.u-list__arrow').exists()).toBe(true);
    expect(wrapper.find('.u-list__link').attributes('href')).toBe('/docs');
  });

  it('支持前缀、值后缀插槽', () => {
    const wrapper = mount(UList, {
      props: { items: [{ key: 'a', label: 'A' }] },
      slots: {
        prefix: () => 'P',
        value: () => 'V',
        suffix: () => 'S',
      },
    });
    expect(wrapper.find('.u-list__item').text()).toContain('P');
    expect(wrapper.find('.u-list__item').text()).toContain('V');
    expect(wrapper.find('.u-list__item').text()).toContain('S');
  });
});

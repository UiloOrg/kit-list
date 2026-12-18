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

  it('激活项受控/非受控与 active-change', async () => {
    const enabled = [
      { key: 'a', label: 'A' },
      { key: 'b', label: 'B' },
    ];
    const wrapper = mount(UList, {
      props: { items: enabled, defaultActiveKey: 'a' },
    });
    expect(wrapper.find('.u-list__item').classes()).toContain('is-active');
    await wrapper.findAll('.u-list__item')[1]!.trigger('click');
    expect(wrapper.emitted('update:activeKey')?.[0]).toEqual(['b']);
    expect(wrapper.findAll('.u-list__item')[1]!.classes()).toContain('is-active');

    const controlled = mount(UList, { props: { items: enabled, activeKey: 'a' } });
    await controlled.findAll('.u-list__item')[1]!.trigger('click');
    expect(controlled.emitted('update:activeKey')?.[0]).toEqual(['b']);
    expect(controlled.emitted('active-change')?.[0]).toEqual(['b']);
    expect(controlled.findAll('.u-list__item')[1]!.classes()).not.toContain('is-active');
  });

  it('受控 activeKey 变化时更新激活项', async () => {
    const wrapper = mount(UList, {
      props: {
        items: [
          { key: 'a', label: 'A' },
          { key: 'b', label: 'B' },
        ],
        activeKey: 'a',
      },
    });
    await wrapper.setProps({ activeKey: 'b' });
    const items = wrapper.findAll('.u-list__item');
    expect(items[0]!.classes()).not.toContain('is-active');
    expect(items[1]!.classes()).toContain('is-active');

    await wrapper.setProps({ activeKey: undefined });
    expect(wrapper.findAll('.u-list__item')[1]!.classes()).toContain('is-active');
  });

  it('键盘 Enter/Space 激活可用项，禁用项不响应', async () => {
    const wrapper = mount(UList, { props: { items } });
    await wrapper.findAll('.u-list__item')[0]!.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('select')?.[0]).toEqual(['a']);
    await wrapper.findAll('.u-list__item')[1]!.trigger('keydown', { key: ' ' });
    expect(wrapper.emitted('select')).toHaveLength(1);
  });

  it('加载骨架、空态与头尾插槽', () => {
    const loading = mount(UList, {
      props: { items, loading: true, loadingRows: 2 },
    });
    expect(loading.findAll('.u-list__skeleton')).toHaveLength(2);
    expect(loading.find('.u-list__status').text()).toBe('加载中…');

    const empty = mount(UList, {
      props: { items: [], emptyText: '暂无内容' },
      slots: { header: () => '头部', footer: () => '底部' },
    });
    expect(empty.find('.u-list__header').text()).toBe('头部');
    expect(empty.find('.u-list__footer').text()).toBe('底部');
    expect(empty.find('.u-list__empty').text()).toBe('暂无内容');
  });

  it('禁用链接不渲染可点击链接', () => {
    const wrapper = mount(UList, {
      props: { items: [{ key: 'a', label: 'A', href: '/x', disabled: true }] },
    });
    expect(wrapper.find('.u-list__link').exists()).toBe(false);
  });
});

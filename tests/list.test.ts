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

  it('点击可用项回传 key', async () => {
    const wrapper = mount(UList, { props: { items } });
    await wrapper.findAll('.u-list__item')[0]!.trigger('click');
    expect(wrapper.emitted('select')?.[0]).toEqual(['a']);
  });
});

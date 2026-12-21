import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UList',
      slug: 'list',
      siteId: 'kit',
      sitePath: 'components/list',
      category: { 'zh-CN': '数据', 'en-US': 'Data' },
      since: '0.1.0',
      examplesOrder: ['BasicDemo', 'ActiveDemo', 'HeaderFooterDemo', 'StatesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});

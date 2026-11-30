import { createApp } from 'vue';

import ActiveDemo from '../../examples/ActiveDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import HeaderFooterDemo from '../../examples/HeaderFooterDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['active', ActiveDemo],
  ['header-footer', HeaderFooterDemo],
  ['states', StatesDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}

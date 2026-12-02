import type { Props as UListProps, Emits as UListEmits, Slots as UListSlots } from './UList.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UList?: UiloComponentDefault<UListProps, UListEmits, UListSlots>;
  }
}

import { ref } from "vue";
import { defineStore, acceptHMRUpdate } from "pinia";

import type { TStoreFlags } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

export const useStoreFlags = defineStore("flags", () => {
  const $$ = useUtils();

  const store = ref(<TStoreFlags>{});

  // batch set
  const commit = (flags: TStoreFlags) => {
    $$.core.cp(store.value, flags);
  };

  const on = (name: string) => {
    commit({ [name]: true });
  };

  const off = (name: string) => {
    commit({ [name]: false });
  };

  const item = (name: string, DEFAULT = false) => {
    return store.value[name] ?? DEFAULT;
  };

  const toggle = (name: string) => {
    commit({ [name]: !item(name) });
  };

  const use = (newStore: TStoreFlags) => {
    store.value = newStore;
  };

  return {
    item,
    commit,
    on,
    off,
    toggle,
    use,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStoreFlags, import.meta.hot));
}

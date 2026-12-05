import { readonly, ref } from "vue";
import { defineStore, acceptHMRUpdate } from "pinia";

import type { TJson, TJsonData } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

export const useStoreMain = defineStore("main", () => {
  const $$ = useUtils();

  const store = ref(<TJsonData>{});

  const item = (path: string) => $$.get(store.value, path);
  const commit = (patch: Record<string, TJson>) => {
    $$.each(patch, (value, path) => {
      $$.set(store.value, path, value);
    });
  };
  const rm = (...paths: string[]) => {
    $$.each(paths, (path) => {
      $$.unset(store.value, path);
    });
  };
  const isSet = (path: string) => $$.hasPath(store.value, path);

  return {
    store: readonly(store),
    item,
    commit,
    rm,
    isSet,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStoreMain, import.meta.hot));
}

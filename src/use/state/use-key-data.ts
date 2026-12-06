import { computed, ref, shallowRef } from "vue";

import type { TNullish } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

type TDataCache<TData = unknown> = Record<string, TData>;

export const useKeyData = <TData = unknown>(
  initial = <TDataCache<TData>>{},
) => {
  const $$ = useUtils();

  const cache = ref(initial);

  const d = (key: TNullish<string>) =>
    $$.isPresent(key) ? cache.value[key] : undefined;

  const key = shallowRef<TNullish<string>>();
  const data = computed(() => d(key.value));

  const keys = computed(() => $$.keys(cache.value));

  const commit = (patch: TDataCache<TData>) => {
    $$.core.cp(cache.value, patch);
  };

  const rm = (...keysToRm: string[]) => {
    cache.value = $$.reduce(
      $$.difference(keys.value, keysToRm),
      (res, key) => {
        res[key] = d(key)!;
        return res;
      },
      <TDataCache<TData>>{},
    );
  };

  return {
    key,
    data,
    keys,
    commit,
    rm,
  };
};

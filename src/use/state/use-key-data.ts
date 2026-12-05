import { computed, ref, shallowRef } from "vue";

import type { TNullish } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

type TDataCache<TData = unknown> = Record<string, TData>;

export const useKeyData = <TData = unknown>(
  initial = <TDataCache<TData>>{},
) => {
  const $$ = useUtils();

  const cache = ref(initial);

  const key = shallowRef<TNullish<string>>();
  const data = computed(() =>
    $$.isPresent(key.value) ? cache.value[key.value] : undefined,
  );

  const keys = computed(() => $$.keys(cache.value));

  const commit = (patch: TDataCache<TData>) => {
    $$.core.cp(cache.value, patch);
  };

  const rm = (...keysToRm: string[]) => {
    const c = cache.value;
    cache.value = $$.reduce(
      $$.difference(keys.value, keysToRm),
      (res, key) => {
        res[key] = c[key]!;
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

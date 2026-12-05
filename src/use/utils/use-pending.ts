import { computed, ref, toValue } from "vue";

import type { TWatchDep } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

type TUsePendingDeps<T = unknown> = Record<string, TWatchDep<T>>;

export const usePending = <T = unknown>() => {
  const $$ = useUtils();

  const deps = ref(<TUsePendingDeps<T>>{});

  const pending = computed(() =>
    $$.some(deps.value, (dep) => Boolean(toValue(dep))),
  );

  const track = (addDeps: TUsePendingDeps<T>) => {
    $$.core.cp(deps.value, addDeps);
  };

  const ignore = (...keys: string[]) => {
    deps.value = $$.omit(deps.value, keys);
  };

  const reset = () => {
    deps.value = <TUsePendingDeps<T>>{};
  };

  return { pending, track, ignore, reset };
};

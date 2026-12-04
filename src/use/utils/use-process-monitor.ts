import { shallowRef } from "vue";

import type { TFunction, TMaybeAsync, TNullish } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

export const useProcessMonitor = () => {
  const $$ = useUtils();

  const processing = shallowRef<TNullish<boolean>>(null);
  const error = shallowRef<any>(null);
  const success = shallowRef<TNullish<boolean>>(null);

  const begin = (callback?: TFunction) => {
    error.value = null;
    success.value = false;
    processing.value = true;
    callback?.();
  };

  const setError = (err: any) => {
    error.value = err;
  };

  const successful = (callback?: TFunction) => {
    success.value = true;
    callback?.();
  };

  const done = (callback?: TFunction) => {
    processing.value = false;
    callback?.();
  };

  // handle status flags for fn that resolves a value, or throws
  const exec = async <T = unknown>(
    f: () => TMaybeAsync<T>,
    present = false,
  ) => {
    begin();
    try {
      return await $$.resolved<T>(f(), present);
    } catch (e) {
      setError(e);
    } finally {
      done();
      if (!error.value) successful();
    }
  };

  return {
    // status
    processing,
    error,
    success,

    // set phases
    begin,
    setError,
    successful,
    done,

    // action
    exec,
  };
};

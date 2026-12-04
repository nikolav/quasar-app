import { useToggle } from "@vueuse/core";

import { useUtils } from "@/use/utils/use-utils";

export const useToggleFlag = (initial = false) => {
  const [isActive, toggle] = useToggle(initial);
  const $$ = useUtils();
  return $$.core.cp(
    () => {
      toggle();
    },
    {
      isActive,
      on: () => {
        isActive.value = true;
      },
      off: () => {
        isActive.value = false;
      },
    },
  );
};

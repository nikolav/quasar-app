import { shallowRef } from "vue";

import { idGen } from "@/utils/id-gen/id-gen";
import { useUtils } from "@/use/utils/use-utils";

const nextid = (prefix = "") => `${prefix}${idGen()}`;

export const useUniqueid = (prefix = "") => {
  const $$ = useUtils();

  const id = shallowRef(nextid(prefix));
  return $$.core.cp(
    () => {
      id.value = nextid(prefix);
    },
    { id },
  );
};

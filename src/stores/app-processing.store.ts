import { defineStore, acceptHMRUpdate } from "pinia";

import { usePending } from "@/use/utils/use-pending";

export const useStoreAppProcessing = defineStore("app-processing", () => ({
  ...usePending(),
}));

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useStoreAppProcessing, import.meta.hot),
  );
}

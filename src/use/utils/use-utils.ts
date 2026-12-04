import { inject } from "vue";

import { TOKEN_APP_COMMON_UTILS } from "@/keys";

export const useUtils = () => {
  return inject(TOKEN_APP_COMMON_UTILS)!;
};

import { inject } from "vue";

import { TOKEN_APP_CONFIG } from "@/keys";

export const useAppConfig = () => {
  return inject(TOKEN_APP_CONFIG)!;
};

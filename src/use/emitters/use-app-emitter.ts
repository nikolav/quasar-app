import { inject } from "vue";

import { TOKEN_APP_EMITTER$ } from "@/keys";

export const useAppEmitter = () => {
  return inject(TOKEN_APP_EMITTER$)!;
};

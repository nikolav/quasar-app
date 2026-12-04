import { defineBoot } from "#q-app";

import { utils } from "@/utils";
import { TOKEN_APP_COMMON_UTILS } from "@/keys";

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli-vite/boot-files
export default defineBoot(async ({ app }) => {
  app.provide(TOKEN_APP_COMMON_UTILS, utils);
});

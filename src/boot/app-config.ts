import { defineBoot } from "#q-app";

import { TOKEN_APP_CONFIG } from "@/keys";
import { config as appConfig } from "@/config/app-config";

// more info on params: https://v2.quasar.dev/quasar-cli-vite/boot-files
export default defineBoot(async (cx) => {
  cx.app.provide(TOKEN_APP_CONFIG, appConfig);
});

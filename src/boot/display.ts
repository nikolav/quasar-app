import { defineBoot } from "#q-app";
import { Screen } from "quasar";

import { displayDefaults } from "@/assets/breakpoints";

// more info on params: https://v2.quasar.dev/quasar-cli-vite/boot-files
export default defineBoot(async () => {
  Screen.setSizes(displayDefaults.thresholds);
});

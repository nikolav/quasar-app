import { defineBoot } from "#q-app";
import { Screen } from "quasar";
import pick_ from "lodash-es/pick";

import { displayDefaults } from "@/assets/breakpoints";

// more info on params: https://v2.quasar.dev/quasar-cli-vite/boot-files
export default defineBoot(async () => {
  Screen.setSizes(pick_(displayDefaults.thresholds, ["sm", "md", "lg", "xl"]));
});

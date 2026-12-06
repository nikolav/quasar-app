<script setup lang="ts">
import { useQuasar } from "quasar";

import { reMatchLocalIconName } from "@/utils/re";

const $q = useQuasar();

$q.iconMapFn = (name) => {
  const ico = name.match(reMatchLocalIconName)?.[1];
  return ico ? { icon: `svguse:app-icons.svg#${ico}` } : undefined;
};

// @@eos
</script>

<template>
  <slot />
</template>

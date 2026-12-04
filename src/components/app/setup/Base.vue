<script setup lang="ts">
import { useSubscription } from "@vueuse/rxjs";

import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useUtils } from "@/use/utils/use-utils";

const $$ = useUtils();
const emitter$ = useAppEmitter();

useSubscription(
  emitter$.subscribe((event) => {
    $$.onDebug({ event });
  }),
);

// @@eos
</script>

<template>
  <slot />
</template>

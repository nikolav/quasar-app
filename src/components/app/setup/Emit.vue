<script setup lang="ts">
import { watchEffect } from "vue";
import { usePreferredDark } from "@vueuse/core";

import type { TEventApp } from "@/types";
import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useAppConfig } from "@/use/config/use-app-config";

const preferredDark = usePreferredDark();
const emitter$ = useAppEmitter();
const config = useAppConfig();

watchEffect(() => {
  emitter$.next(<TEventApp<boolean>>{
    type: config.events.EVENT_PREFERRED_DARK,
    payload: preferredDark.value,
  });
});

// @@eos
</script>

<template>
  <slot />
</template>

<script setup lang="ts">
import { useQuasar } from "quasar";
import { computed, watchEffect } from "vue";
import { useI18n } from "vue-i18n";

import type { TEventApp } from "@/types";
import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useAppConfig } from "@/use/config/use-app-config";

const config = useAppConfig();

const i18n = useI18n();

const emitter$ = useAppEmitter();

const $q = useQuasar();
const preferredDark = computed(() => $q.dark.isActive);

watchEffect(() => {
  emitter$.next(<TEventApp<boolean>>{
    type: config.events.EVENT_PREFERRED_DARK,
    payload: preferredDark.value,
  });
});

watchEffect(() => {
  emitter$.next(<TEventApp<string>>{
    type: config.events.LOCALE_CHANGE,
    payload: i18n.locale.value,
  });
});

// @@eos
</script>

<template>
  <slot />
</template>

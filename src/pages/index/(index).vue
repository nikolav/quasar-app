<script setup lang="ts">
import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useUtils } from "@/use/utils/use-utils";

import AppUtilsDemo from "@/components/app/utils/Demo.vue";

const emitter$ = useAppEmitter();
const $$ = useUtils();
</script>
<template>
  <q-page class="flex flex-center">
    <div class="column items-center t-gap-5">
      <AppUtilsDemo class="*t-w-[555px] !t-bg-sky-100" />
      <AppUtilsDemo class="*t-w-[555px] !t-bg-lime-100" />
      <AppUtilsDemo class="*t-w-[555px] !t-bg-red-100" />

      <q-btn
        class="q-mt-md"
        color="secondary"
        label="ok"
        @click="emitter$.next({ type: 'foo:1', payload: $$.random(100) })"
      />

      <q-btn
        class="q-mt-md"
        color="primary"
        to="/second"
        label="📃 Second Page"
        no-caps
      />
    </div>
  </q-page>
</template>

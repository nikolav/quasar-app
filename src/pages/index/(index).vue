<script setup lang="ts">
import Demo from "@/components/Demo.vue";
import { useUtils } from "@/use/utils/use-utils";

const $$ = useUtils();
const ok = () => {
  $$.onDebug({ x: $$.random(100) });
};
</script>
<template>
  <q-page class="flex flex-center">
    <div class="row items-center t-gap-2">
      <Demo />

      <q-btn
        class="q-mt-md"
        color="primary"
        to="/second"
        label="📃 Second Page"
        no-caps
      />
      <q-btn @click="ok" class="q-mt-md" color="secondary" label="Ok" />
    </div>
  </q-page>
</template>

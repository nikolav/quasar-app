<script setup lang="ts">
import { default as Demo } from "@/components/Demo.vue";
</script>
<template>
  <q-page class="flex flex-center">
    <div class="column items-center">
      <Demo />

      <q-btn
        class="q-mt-md"
        color="primary"
        to="/second"
        label="Go to Second Page"
        no-caps
      />
    </div>
  </q-page>
</template>

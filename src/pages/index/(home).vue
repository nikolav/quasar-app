<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppBoxBase from "@/components/app/box/Base.vue";

definePage({
  name: "index",
});

const { locale } = useI18n();

// @@eos
</script>
<template>
  <q-page>
    <AppBoxBase class="row flex-center q-gutter-x-sm">
      <q-btn @click="locale = 'sr-Cyrl'">sr-Cyrl</q-btn>
      <q-btn @click="locale = 'sr-Latn'">sr-Latn</q-btn>
      <q-btn @click="locale = 'en-US'">en-US</q-btn>
      <span>{{ $t("hello") }}</span>
    </AppBoxBase>
    <AppBoxBase class="row flex-center !t-mt-2">
      <q-btn color="primary" :to="{ name: 'about' }">page:about</q-btn>
    </AppBoxBase>
  </q-page>
</template>

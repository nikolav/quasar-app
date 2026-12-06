<script setup lang="ts">
import { useI18n } from "vue-i18n";

import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useUtils } from "@/use/utils/use-utils";

const { locale } = useI18n();

const emitter$ = useAppEmitter();
const $$ = useUtils();
</script>
<template>
  <q-page class="flex flex-center">
    <div class="column items-center t-gap-5">
      <div class="t-flex t-items-center t-gap-2">
        <span>{{ $t("hello") }}</span>
        <q-btn color="primary" label="sr" @click="locale = 'sr-Latn'" />
        <q-btn label="sr-Cyrl" @click="locale = 'sr-Cyrl'" />
        <q-btn label="en" @click="locale = 'en-US'" />
        <q-icon name="local:ic:baseline-home" size="2rem" />
      </div>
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

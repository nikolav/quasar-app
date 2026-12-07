<script setup lang="ts">
import { useI18n } from "vue-i18n";

import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useUtils } from "@/use/utils/use-utils";

definePage({
  name: "index",
});

const { locale } = useI18n();

const emitter$ = useAppEmitter();
const $$ = useUtils();
</script>
<template>
  <q-page class="flex flex-center">
    <div class="column items-center t-gap-5">
      <div class="t-flex t-items-center t-gap-2">
        <q-item>
          <q-item-section side>
            <q-icon name="local:iron-man-mask" size="2rem" />
          </q-item-section>
          <q-item-section>
            <span>{{ $t("hello") }}</span>
          </q-item-section>
        </q-item>

        <q-btn color="primary" label="sr" @click="locale = 'sr-Latn'" />
        <q-btn label="sr-Cyrl" @click="locale = 'sr-Cyrl'" />
        <q-btn label="en" @click="locale = 'en-US'" />
      </div>
      <q-btn
        class="q-mt-md text-on-surface"
        label="ok"
        @click="emitter$.next({ type: 'foo:1', payload: $$.random(100) })"
        color="surface"
      />

      <q-btn
        class="q-mt-md"
        :to="{ name: 'about' }"
        label="📃 Second Page"
        no-caps
      />
    </div>
  </q-page>
</template>

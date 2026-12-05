<script setup lang="ts">
import { useLocalStorage } from "@vueuse/core";
import { filter, switchMap } from "rxjs/operators";
import { useSubscription } from "@vueuse/rxjs";

import { useUtils } from "@/use/utils/use-utils";
import { useAppEmitter } from "@/use/emitters/use-app-emitter";
import { useAppConfig } from "@/use/config/use-app-config";
import { useStoreQuasarLanguagePack } from "@/stores/use-quasar-language-pack.store";

const config = useAppConfig();
const $$ = useUtils();
const emitter$ = useAppEmitter();
const qpack = useStoreQuasarLanguagePack();
const localeSaved = useLocalStorage(config.key.LOCALE_SAVED, "");

useSubscription(
  emitter$
    .pipe(
      filter(
        (event) =>
          config.events.LOCALE_CHANGE === event.type &&
          $$.isPresent(event.payload),
      ),
      switchMap((event) => qpack.set(String(event.payload))),
    )
    .subscribe((locale) => {
      localeSaved.value = locale;
    }),
);

// @@eos
</script>

<template>
  <slot />
</template>

<script setup lang="ts">
import { useUtils } from "@/use/utils/use-utils";

import AppBoxBase from "@/components/app/box/Base.vue";

const $$ = useUtils();

// @@eos
</script>

<template>
  <AppBoxBase
    class="t-text-red-500 md:t-text-shadow-sm t-font-app-comic text-h4"
  >
    <slot> component:demo:[{{ $$.random(10) }}] </slot>
  </AppBoxBase>
</template>

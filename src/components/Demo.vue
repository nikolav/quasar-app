<script setup lang="ts">
import { useUtils } from "@/use/utils/use-utils";

const $$ = useUtils();

// @@eos
</script>

<template>
  <div
    class="t-text-red-500 *t-italic md:t-text-shadow-sm t-font-app-comic text-h5"
  >
    <slot> component:demo:[{{ $$.random(10) }}] </slot>
  </div>
</template>

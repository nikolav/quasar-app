<script setup lang="ts">
import { useUtils } from "@/use/utils/use-utils";

const $$ = useUtils();

// @@eos
</script>

<template>
  <div class="text-italic">component:demo:[{{ $$.random(10) }}]</div>
</template>

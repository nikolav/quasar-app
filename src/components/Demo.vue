<script setup lang="ts">
import { TOKEN_APP_COMMON_UTILS } from "@/keys";
import { inject } from "vue";

const $$ = inject(TOKEN_APP_COMMON_UTILS)!;

// @@eos
</script>

<template>
  <div class="text-italic">component:demo:[{{ $$.random(10) }}]</div>
</template>

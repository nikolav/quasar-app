<script setup lang="ts">
import AppSetupBase from "@/components/app/setup/Base.vue";
import AppSetupEmit from "@/components/app/setup/Emit.vue";
</script>
<template>
  <AppSetupBase />
  <AppSetupEmit />
  <router-view />
</template>

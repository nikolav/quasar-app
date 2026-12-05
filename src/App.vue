<script setup lang="ts">
import AppSetupBase from "@/components/app/setup/Base.vue";
import AppSetupEmit from "@/components/app/setup/Emit.vue";
import AppSetupOnLocaleChange from "@/components/app/setup/OnLocaleChange.vue";
</script>
<template>
  <AppSetupBase />

  <AppSetupOnLocaleChange />

  <AppSetupEmit />

  <router-view />
</template>

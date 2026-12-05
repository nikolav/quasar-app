<script setup lang="ts">
import AppSetupBase from "@/components/app/setup/Base.vue";
import AppSetupEmit from "@/components/app/setup/Emit.vue";
import AppSetupOnLocaleChange from "@/components/app/setup/OnLocaleChange.vue";
import AppStupOnPreferredDarkChange from "@/components/app/setup/OnPreferredDarkChange.vue";
</script>
<template>
  <AppSetupBase />

  <AppSetupOnLocaleChange />

  <AppStupOnPreferredDarkChange />

  <AppSetupEmit />

  <router-view />
</template>

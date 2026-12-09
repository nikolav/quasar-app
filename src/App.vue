<script setup lang="ts">
import AppSetupBase from "@/components/app/setup/Base.vue";
import AppSetupEmit from "@/components/app/setup/Emit.vue";
import AppSetupOnLocaleChange from "@/components/app/setup/OnLocaleChange.vue";
import AppSetupOnPreferredDarkChange from "@/components/app/setup/OnPreferredDarkChange.vue";
import AppSetupIcons from "@/components/app/setup/Icons.vue";
</script>
<template>
  <AppSetupBase />

  <AppSetupIcons />

  <AppSetupOnLocaleChange />

  <AppSetupOnPreferredDarkChange />

  <AppSetupEmit />

  <router-view />
</template>

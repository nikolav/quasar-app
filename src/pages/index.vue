<script setup lang="ts">
import { useAppConfig } from "@/use/config/use-app-config";
import { useToggleFlag } from "@/use/utils/use-toggle-flag";

const confing = useAppConfig();

const toggleDrawer = useToggleFlag();
</script>

<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleDrawer"
        />

        <q-toolbar-title> Quasar App </q-toolbar-title>

        <div>Quasar v{{ $q.version }}</div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view v-slot="cx">
        <transition :name="confing.app.defaultRouteTransition">
          <component :is="cx.Component" />
        </transition>
      </router-view>
    </q-page-container>
  </q-layout>
</template>

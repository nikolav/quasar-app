<script setup lang="ts">
import { computed, shallowRef, watch } from "vue";

import { TNullish } from "@/types";
import AppBoxBase from "@/components/app/box/Base.vue";

// bounce
// flash
// pulse
// rubberBand
// shakeX
// shakeY
// headShake
// swing
// tada
// wobble
// jello
// heartBeat
const props = withDefaults(
  defineProps<{
    effect?: string;
  }>(),
  {
    effect: "shakeX",
  },
);

const emit = defineEmits<{
  done: [];
}>();

const m = defineModel();

const effectName = shallowRef<TNullish<string>>();
const effectClass = computed(() => effectName.value);

watch(m, (m) => {
  // skip empty
  if (!m) return;

  // if running, abort
  if (effectName.value) return;

  // init animation
  effectName.value = props.effect;
});

const onEnd = () => {
  effectName.value = null;
  emit("done");
};

// @@eos
</script>

<template>
  <AppBoxBase class="animated" :class="effectClass" @animationend="onEnd">
    <slot />
  </AppBoxBase>
</template>

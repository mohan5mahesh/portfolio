<script setup>
// Shows an app's icon in a coloured tile. Uses the app's own logo file instead if one is set in apps.js.
import { computed } from 'vue'
import { apps } from '../data/apps.js'
import { color } from '../data/colors.js'

const props = defineProps({ app: { type: String, required: true }, size: { type: Number, default: 40 } })
const a = computed(() => apps[props.app])
const tint = computed(() => `color-mix(in srgb, ${color[a.value.color]} 15%, var(--color-card))`)
</script>

<template>
  <span v-if="a" class="inline-grid place-items-center shrink-0 rounded-[28%]"
    :style="{ width: size + 'px', height: size + 'px', background: a.logo ? 'transparent' : tint }" aria-hidden="true">
    <img v-if="a.logo" :src="a.logo" alt="" class="size-full object-contain" />
    <svg v-else viewBox="0 0 24 24" :style="{ width: size * 0.6 + 'px', height: size * 0.6 + 'px' }" fill="none"
      :stroke="color[a.color]" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" v-html="a.icon"></svg>
  </span>
</template>

<script setup>
import { skills } from '../data/content.js'
import { color } from '../data/colors.js'
import { apps, appOrder } from '../data/apps.js'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="skills" class="band">
    <div class="wrap">
      <h2 v-reveal class="section-title">Skills</h2>
      <p class="section-intro mb-8">The Zoho apps I work with, then the other skills I use with them.</p>
      <h3 v-reveal class="text-xl font-bold mb-4">Zoho apps I work with</h3>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-3 mb-10">
        <div v-for="(k, i) in appOrder" :key="k" v-reveal="(i % 4) * 60" class="lift box p-4 flex items-center gap-3.5">
          <AppIcon :app="k" :size="48" />
          <div>
            <strong class="block text-base leading-snug">{{ apps[k].name }}</strong>
            <span class="block text-sm text-soft leading-snug">{{ apps[k].about }}</span>
          </div>
        </div>
      </div>
      <h3 v-reveal class="text-xl font-bold mb-4">Other skills</h3>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        <div v-for="(s, i) in skills" :key="s.title" v-reveal="(i % 3) * 90" class="lift box p-5 md:p-6">
          <h3 class="flex items-center gap-2.5 text-lg font-bold">
            <span class="size-4 rounded-full border-4 shrink-0" :style="{ borderColor: color[s.color] }"></span>{{ s.title }}
          </h3>
          <p class="text-[15px] text-soft mt-1.5 mb-3">{{ s.line }}</p>
          <div class="flex flex-wrap gap-1.5"><span v-for="i in s.items" :key="i" class="chip">{{ i }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>

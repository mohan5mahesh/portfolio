<script setup>
import { jobs } from '../data/content.js'
import { color } from '../data/colors.js'
</script>

<template>
  <section id="experience" class="band bg-panel">
    <div class="wrap">
      <h2 v-reveal class="section-title">Experience</h2>
      <p class="section-intro mb-8">Main achievements first. Open “Technical details” for the full list of tools and work.</p>
      <div class="relative pl-10 sm:pl-13 grid gap-5">
        <div class="absolute left-[9px] sm:left-[15px] top-6 bottom-6 w-2.5 rounded-full bg-[linear-gradient(var(--color-metro-red)_0_50%,var(--color-metro-blue)_50%_78%,var(--color-metro-green)_78%)]"></div>
        <article v-for="job in jobs" :key="job.when" v-reveal class="box relative p-5 sm:p-6">
          <span class="absolute -left-10 sm:-left-12 top-6 size-7 sm:size-8 rounded-full bg-bg border-[6px] sm:border-[7px] border-ink"></span>
          <div class="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-1">
            <h3 class="text-xl font-bold">{{ job.title }}</h3>
            <span class="text-[15px] font-semibold text-soft whitespace-nowrap">{{ job.when }}</span>
          </div>
          <div class="text-soft mt-0.5">{{ job.org }}</div>
          <p class="mt-3.5 max-w-[75ch]">{{ job.summary }}</p>
          <ul class="mt-3.5 grid gap-2 list-none p-0">
            <li v-for="w in job.wins" :key="w" class="flex gap-2.5 items-start">
              <svg viewBox="0 0 20 20" class="size-[18px] shrink-0 mt-1" aria-hidden="true">
                <circle cx="10" cy="10" r="10" fill="var(--color-metro-green)" />
                <path d="M5 10.5l3 3 7-7" fill="none" stroke="white" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>{{ w }}
            </li>
          </ul>
          <details class="group mt-4 border-t border-line pt-3">
            <summary class="cursor-pointer font-bold text-[15px] min-h-9 flex items-center gap-2 list-none">
              <span class="size-6 rounded-full bg-panel grid place-items-center font-extrabold group-open:hidden">+</span>
              <span class="size-6 rounded-full bg-panel hidden place-items-center font-extrabold group-open:grid">–</span>
              Technical details
            </summary>
            <div v-if="job.techGroups" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 mt-3 text-[15px]">
              <div v-for="g in job.techGroups" :key="g.title">
                <h4 class="flex items-center gap-2 font-bold mb-1"><i class="w-4.5 h-1.5 rounded" :style="{ background: color[g.color] }"></i>{{ g.title }}</h4>
                <ul class="pl-4.5 list-disc"><li v-for="i in g.items" :key="i" class="my-1">{{ i }}</li></ul>
              </div>
            </div>
            <ul v-else class="pl-4.5 list-disc mt-2.5 text-[15px]"><li v-for="t in job.tech" :key="t" class="my-1">{{ t }}</li></ul>
          </details>
        </article>
      </div>
    </div>
  </section>
</template>

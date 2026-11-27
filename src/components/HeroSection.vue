<script setup>
import { profile, results } from '../data/content.js'
import { color } from '../data/colors.js'
import CountUp from './CountUp.vue'
import AppIcon from './AppIcon.vue'
import { apps } from '../data/apps.js'
const stripe = ['red', 'blue', 'amber', 'green']
</script>

<template>
  <header id="top" class="band">
    <div class="wrap">
      <div class="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center">
        <div>
          <div class="rise inline-flex items-center gap-2 text-[15px] font-semibold bg-panel px-3.5 py-2 rounded-2xl mb-5">
            <i class="pulse size-2.5 rounded-full bg-metro-green shrink-0"></i>{{ profile.status }}
          </div>
          <h1 style="animation-delay:.08s" class="rise text-[34px] sm:text-[44px] lg:text-[56px] font-extrabold">Hi, I'm Mohan. I make business software work for the people using it.</h1>
          <p style="animation-delay:.16s" class="rise section-intro text-[19px] mt-4">
            I'm a <b class="text-ink">Zoho Developer with nearly 5 years of experience</b>. I build custom business apps, connect a company's
            systems so information flows on its own, and automate the repetitive work that slows teams down.
          </p>
          <div style="animation-delay:.24s" class="rise flex flex-wrap gap-3 mt-6">
            <a class="btn" href="#contact">Contact me</a>
            <a class="btn btn-ghost" :href="profile.resume" download>Download resume (PDF)</a>
          </div>
          <div style="animation-delay:.28s" class="rise flex flex-wrap gap-x-5 gap-y-1 mt-4 text-[15px] font-semibold">
            <a :href="profile.linkedin" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 min-h-11 underline underline-offset-4 decoration-line hover:decoration-ink">LinkedIn <svg viewBox="0 0 20 20" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5M16 4l-7 7M14 12v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3"/></svg></a>
            <a :href="profile.github" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 min-h-11 underline underline-offset-4 decoration-line hover:decoration-ink">GitHub <svg viewBox="0 0 20 20" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5M16 4l-7 7M14 12v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3"/></svg></a>
          </div>
          <p style="animation-delay:.32s" class="rise mt-6 text-[15px] text-soft border-l-4 border-metro-blue pl-3.5 max-w-[56ch]">
            <b class="text-ink">What is Zoho?</b> A family of online business apps used by companies worldwide for sales, accounts, stock,
            customer support and more. I set these apps up, tailor them, and make them work together.
          </p>
        </div>

        <aside aria-label="Profile at a glance" style="animation-delay:.2s" class="rise box rounded-[22px] overflow-hidden shadow-[0_18px_40px_-24px_rgba(0,0,0,.35)]">
          <div class="bg-night text-[#f1f2f4] px-6 py-5 flex items-center gap-4">
            <div class="size-16 rounded-full border-8 border-metro-red grid place-items-center font-extrabold text-xl shrink-0">{{ profile.initials }}</div>
            <div>
              <h3 class="text-[22px] font-bold text-white">{{ profile.name }}</h3>
              <p class="text-[15px] text-[#b9bdc4]">{{ profile.title }}</p>
            </div>
          </div>
          <div class="flex h-2"><i v-for="s in stripe" :key="s" class="flex-1" :style="{ background: color[s] }"></i></div>
          <dl class="grid sm:grid-cols-2 m-0">
            <div v-for="([k, v], i) in profile.facts" :key="k"
              :class="['px-6 py-4 border-b border-line', i % 2 === 0 ? 'sm:border-r' : '']">
              <dt class="text-[13px] font-semibold text-soft">{{ k }}</dt>
              <dd class="m-0 mt-0.5 text-[17px] font-bold leading-snug">{{ v }}</dd>
            </div>
          </dl>
          <div class="px-6 py-4 flex flex-wrap gap-2">
            <span v-for="k in profile.apps" :key="k" class="chip inline-flex items-center gap-1.5 pl-1"><AppIcon :app="k" :size="22" />{{ apps[k].name }}</span>
            <span v-for="t in profile.tags" :key="t" class="chip">{{ t }}</span>
          </div>
        </aside>
      </div>

      <div aria-label="Results" class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-12">
        <div v-for="(r, i) in results" :key="r.value" v-reveal="i * 90" class="lift bg-panel rounded-[18px] p-4 md:p-6 border-t-[6px]" :style="{ borderTopColor: color[r.color] }">
          <b class="block text-[30px] md:text-[44px] font-extrabold leading-none whitespace-nowrap"><CountUp :value="r.value" /></b>
          <p class="mt-2.5 text-sm md:text-[15px] text-soft leading-snug"><strong class="text-ink">{{ r.bold }}</strong> {{ r.rest }}</p>
        </div>
      </div>
    </div>
  </header>
</template>

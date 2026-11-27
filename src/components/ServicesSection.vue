<script setup>
import { services } from '../data/content.js'
import { color } from '../data/colors.js'

// Simple line icons
const icons = {
  app: '<rect x="4" y="5" width="24" height="22" rx="3"/><path d="M4 11h24M10 16h6M10 21h12"/>',
  link: '<circle cx="8" cy="16" r="4"/><circle cx="24" cy="8" r="4"/><circle cx="24" cy="24" r="4"/><path d="M12 14l8-4M12 18l8 4"/>',
  auto: '<path d="M16 4v6M16 22v6M4 16h6M22 16h6"/><circle cx="16" cy="16" r="6"/>',
  ai: '<rect x="7" y="9" width="18" height="16" rx="4"/><path d="M16 4v5M12 15h.01M20 15h.01M12 20h8M4 15v4M28 15v4"/>',
  chart: '<path d="M5 27h22"/><rect x="7" y="16" width="4" height="11" rx="1"/><rect x="14" y="10" width="4" height="17" rx="1"/><rect x="21" y="5" width="4" height="22" rx="1"/>',
}
</script>

<template>
  <section id="what" class="band bg-panel">
    <div class="wrap">
      <h2 v-reveal class="section-title">What I do</h2>
      <p class="section-intro mb-8">Five kinds of work, each with a real example.</p>
      <div class="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-5">
        <div v-for="(s, i) in services" :key="s.title" v-reveal="(i % 3) * 90" :class="i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'" class="lift box p-5 md:p-6 flex flex-col gap-2.5">
          <div class="size-13 rounded-[14px] grid place-items-center" :style="{ background: `color-mix(in srgb, ${color[s.color]} 16%, var(--color-card))` }">
            <svg viewBox="0 0 32 32" class="size-7.5" fill="none" :stroke="color[s.color]" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="icons[s.icon]"></svg>
          </div>
          <h3 class="text-xl font-bold">{{ s.title }}</h3>
          <p class="text-soft text-base">{{ s.text }}</p>
          <div class="mt-auto pt-3 border-t border-dashed border-line text-[15px]">
            <span class="block text-[13px] font-semibold text-soft">Example</span>{{ s.example }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { profile } from '../data/content.js'

const msg = ref('')
const copy = async () => {
  try { await navigator.clipboard.writeText(profile.email); msg.value = 'Email copied' }
  catch { msg.value = `Copy didn't work here. The address is ${profile.email}` }
}
</script>

<template>
  <section id="contact" class="band bg-night text-[#f1f2f4]">
    <div v-reveal class="wrap grid md:grid-cols-2 gap-8 md:gap-14 items-center">
      <div>
        <h2 class="section-title">Let's talk</h2>
        <p class="text-lg text-[#b9bdc4] mt-3 max-w-[52ch]">I'm open to Zoho developer roles and implementation projects. The quickest way to reach me is by email or phone.</p>
        <div class="flex flex-wrap gap-3 items-center mt-5">
          <button type="button" class="btn bg-[#f1f2f4] text-night border-[#f1f2f4]" @click="copy">Copy email address</button>
          <a :href="profile.resume" download class="btn bg-transparent text-[#f1f2f4] border-[#f1f2f4]">Download resume</a>
          <span class="text-sm text-[#7fd8a8]" aria-live="polite">{{ msg }}</span>
        </div>
      </div>
      <div class="grid">
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#2d3138] py-3.5">
          <span class="text-sm text-[#b9bdc4]">Email</span>
          <a :href="`mailto:${profile.email}`" class="text-[19px] font-bold no-underline break-all">{{ profile.email }}</a>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#2d3138] py-3.5">
          <span class="text-sm text-[#b9bdc4]">Phone</span>
          <a :href="`tel:${profile.phoneLink}`" class="text-[19px] font-bold no-underline">{{ profile.phone }}</a>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#2d3138] py-3.5">
          <span class="text-sm text-[#b9bdc4]">LinkedIn</span>
          <a :href="profile.linkedin" target="_blank" rel="noopener" class="text-[19px] font-bold no-underline inline-flex items-center gap-1.5 break-all">{{ profile.linkedin.replace(/^https?:\/\/(www\.)?/, '') }} <svg viewBox="0 0 20 20" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5M16 4l-7 7M14 12v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3"/></svg></a>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#2d3138] py-3.5">
          <span class="text-sm text-[#b9bdc4]">GitHub</span>
          <a :href="profile.github" target="_blank" rel="noopener" class="text-[19px] font-bold no-underline inline-flex items-center gap-1.5 break-all">{{ profile.github.replace(/^https?:\/\/(www\.)?/, '') }} <svg viewBox="0 0 20 20" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5M16 4l-7 7M14 12v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3"/></svg></a>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#2d3138] py-3.5">
          <span class="text-sm text-[#b9bdc4]">Location</span>
          <strong class="text-[19px]">{{ profile.location }}</strong>
        </div>
      </div>
    </div>
  </section>
</template>

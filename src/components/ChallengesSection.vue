<script setup>
import { challenges } from '../data/content.js'
</script>

<template>
  <section id="challenges" class="band bg-panel">
    <div class="wrap">
      <h2 v-reveal class="section-title">Tough problems I solved</h2>
      <p class="section-intro mb-8">Cases where the software couldn't do the job on its own, so I built the missing piece.</p>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] gap-4 md:gap-5">
        <div v-for="(c, i) in challenges" :key="c.title" v-reveal="(i % 3) * 90" class="lift box p-5 md:p-6 grid gap-2.5 content-start">
          <h3 class="text-xl font-bold">{{ c.title }}</h3>
          <p class="text-[15px] text-soft"><b class="text-ink">Why it was hard:</b> {{ c.why }}</p>
          <p><b class="text-metro-green">My solution:</b> {{ c.fix }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

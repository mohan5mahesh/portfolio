<script setup>
import { ref, computed } from 'vue'
import { projects, profile } from '../data/content.js'
import ImageViewer from './ImageViewer.vue'
import { color } from '../data/colors.js'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'maduras', label: 'Maduras Herbals' },
  { id: 'client', label: 'Client projects' },
]
const filter = ref('all')
const shown = computed(() => projects.filter(p => filter.value === 'all' || p.group === filter.value))
const viewer = ref({ images: [], start: 0, title: '' })
const openViewer = (p, start) => { viewer.value = { images: p.images, start, title: p.title } }
const closeViewer = () => { viewer.value = { images: [], start: 0, title: '' } }
</script>

<template>
  <section id="projects" class="band">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 mb-8">
        <div>
          <h2 v-reveal class="section-title">Projects</h2>
          <p class="section-intro">Each one shows the problem, what I did and the result.</p>
        </div>
        <div role="group" aria-label="Filter projects" class="flex flex-wrap gap-2">
          <button v-for="f in filters" :key="f.id" type="button" :aria-pressed="filter === f.id" @click="filter = f.id"
            :class="['min-h-11 px-4.5 rounded-full border font-semibold text-[15px] cursor-pointer',
              filter === f.id ? 'bg-ink text-bg border-ink' : 'bg-card text-ink border-line hover:border-ink']">{{ f.label }}</button>
        </div>
      </div>
      <TransitionGroup tag="div" name="fade" class="grid md:grid-cols-2 gap-4 md:gap-5">
        <article v-for="(p, i) in shown" :key="p.title" v-reveal="(i % 2) * 90" class="lift box p-5 sm:p-6 grid gap-3.5 content-start">
          <div class="flex items-center gap-2 text-sm font-semibold text-soft">
            <span class="size-3.5 rounded-full border-4 shrink-0" :style="{ borderColor: color[p.color] }"></span>{{ p.who }}
          </div>
          <h3 class="text-xl font-bold">{{ p.title }}</h3>
          <div v-if="p.images" :class="['grid gap-2', p.images.length > 1 ? 'grid-cols-2' : '']">
            <button v-for="(img, j) in p.images" :key="img.src" type="button" @click="openViewer(p, j)"
              class="group relative block rounded-xl overflow-hidden border border-line bg-panel cursor-zoom-in p-0"
              :aria-label="`View larger: ${img.alt}`">
              <span class="flex gap-1 px-2.5 py-1.5 border-b border-line bg-card"><i class="size-2 rounded-full bg-metro-red"></i><i class="size-2 rounded-full bg-metro-amber"></i><i class="size-2 rounded-full bg-metro-green"></i></span>
              <img :src="img.src" :alt="img.alt" loading="lazy" class="block w-full aspect-[8/5] object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" />
              <span class="absolute right-2 bottom-2 text-xs font-bold bg-ink text-bg rounded-full px-2.5 py-1 opacity-90">View larger</span>
            </button>
          </div>
          <div class="grid gap-2.5">
            <div class="grid sm:grid-cols-[110px_minmax(0,1fr)] gap-0.5 sm:gap-3">
              <span class="text-sm font-bold text-soft pt-px">The problem</span><p>{{ p.problem }}</p>
            </div>
            <div class="grid sm:grid-cols-[110px_minmax(0,1fr)] gap-0.5 sm:gap-3">
              <span class="text-sm font-bold text-soft pt-px">What I did</span><p>{{ p.did }}</p>
            </div>
          </div>
          <div class="rounded-xl px-3.5 py-2.5 font-semibold bg-[color-mix(in_srgb,var(--color-metro-green)_12%,var(--color-card))]">Result: {{ p.result }}</div>
          <div class="text-sm text-soft">Tools: {{ p.tools }}</div>
        </article>
      </TransitionGroup>
      <p v-if="profile.showSampleNote" class="mt-4 text-sm text-soft">Screens shown are samples with example data, not live client systems.</p>
    </div>
    <ImageViewer :images="viewer.images" :start="viewer.start" :title="viewer.title" @close="closeViewer" />
  </section>
</template>

<style scoped>
.fade-enter-active { transition: opacity .25s ease, transform .25s ease; }
.fade-enter-from { opacity: 0; transform: translateY(6px); }
@media (prefers-reduced-motion: reduce) { .fade-enter-active { transition: none; } }
</style>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const links = [
  { id: 'what', label: 'What I do' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
]
const open = ref(false)
const current = ref('')
let observer

onMounted(() => {
  // Highlight the menu item for the section in view
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) current.value = e.target.id })
  }, { rootMargin: '-45% 0px -50% 0px' })
  links.forEach(l => { const el = document.getElementById(l.id); if (el) observer.observe(el) })
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav aria-label="Main" class="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-line px-4 sm:px-[5vw] py-2">
    <div class="wrap flex items-center justify-between gap-3">
      <a href="#top" class="flex items-center gap-2.5 font-extrabold text-lg min-h-11 no-underline">
        <span class="size-6 rounded-full border-[6px] border-metro-red shrink-0"></span>Mohan M
      </a>
      <button type="button" class="md:hidden min-h-11 px-4 rounded-xl border border-line bg-bg font-semibold text-[15px] cursor-pointer"
        :aria-expanded="open" aria-controls="nav-links" @click="open = !open">{{ open ? 'Close' : 'Menu' }}</button>
      <div id="nav-links"
        :class="[open ? 'flex' : 'hidden', 'md:flex absolute md:static left-0 right-0 top-full flex-col md:flex-row items-stretch md:items-center gap-0.5 bg-bg md:bg-transparent border-b md:border-0 border-line px-4 sm:px-[5vw] md:px-0 pt-2 pb-4 md:p-0']">
        <a v-for="l in links" :key="l.id" :href="'#' + l.id" @click="open = false"
          :class="['no-underline font-semibold text-[15px] px-3 py-3 md:py-2.5 rounded-xl hover:bg-panel', current === l.id ? 'bg-panel shadow-[inset_0_-3px_0_var(--color-metro-red)]' : '']">{{ l.label }}</a>
        <a href="#contact" class="btn mt-2 md:mt-0 md:ml-2" @click="open = false">Contact me</a>
      </div>
    </div>
  </nav>
</template>

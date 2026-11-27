<script setup>
// Full-size screenshot viewer. Close with Esc, the button or a click outside; arrows move between images.
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'

const props = defineProps({ images: { type: Array, default: () => [] }, start: { type: Number, default: 0 }, title: { type: String, default: '' } })
const emit = defineEmits(['close'])
const i = ref(props.start)
const closeBtn = ref(null)
let lastFocus = null

const move = d => { i.value = (i.value + d + props.images.length) % props.images.length }
const onKey = e => {
  if (e.key === 'Escape') emit('close')
  if (e.key === 'ArrowRight' && props.images.length > 1) move(1)
  if (e.key === 'ArrowLeft' && props.images.length > 1) move(-1)
}

watch(() => props.images, async imgs => {
  if (imgs.length) {
    i.value = props.start
    lastFocus = document.activeElement
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    await nextTick(); closeBtn.value?.focus()
  } else {
    document.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
    lastFocus?.focus?.()
  }
}, { immediate: true })
onBeforeUnmount(() => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' })
</script>

<template>
  <Transition name="viewer">
    <div v-if="images.length" class="fixed inset-0 z-50 bg-black/75 grid place-items-center p-3 sm:p-8" role="dialog" aria-modal="true" :aria-label="title" @click.self="emit('close')">
      <div class="w-full max-w-[1100px] bg-card rounded-2xl overflow-hidden shadow-2xl">
        <div class="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-line">
          <strong class="text-base truncate">{{ title }}<span v-if="images.length > 1" class="text-soft font-semibold"> · {{ i + 1 }} of {{ images.length }}</span></strong>
          <div class="flex gap-2 shrink-0">
            <template v-if="images.length > 1">
              <button type="button" class="min-h-11 min-w-11 rounded-xl border border-line font-bold cursor-pointer hover:bg-panel" aria-label="Previous image" @click="move(-1)">←</button>
              <button type="button" class="min-h-11 min-w-11 rounded-xl border border-line font-bold cursor-pointer hover:bg-panel" aria-label="Next image" @click="move(1)">→</button>
            </template>
            <button ref="closeBtn" type="button" class="min-h-11 px-4 rounded-xl bg-ink text-bg font-bold cursor-pointer" @click="emit('close')">Close</button>
          </div>
        </div>
        <img :src="images[i].src" :alt="images[i].alt" class="block w-full h-auto max-h-[78vh] object-contain bg-panel" />
        <p class="px-4 py-3 text-[15px] text-soft">{{ images[i].alt }}</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.viewer-enter-active, .viewer-leave-active { transition: opacity .2s ease; }
.viewer-enter-from, .viewer-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .viewer-enter-active, .viewer-leave-active { transition: none; } }
</style>

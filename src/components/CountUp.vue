<script setup>
// Counts a number up from 0 when it first appears, keeping any text around it ("70%+", "<5 min").
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({ value: { type: String, required: true }, duration: { type: Number, default: 1400 } })
const match = props.value.match(/^(\D*)(\d+)(.*)$/)
const prefix = match ? match[1] : ''
const target = match ? Number(match[2]) : 0
const suffix = match ? match[3] : props.value
const shown = ref(match ? '0' : props.value)
const el = ref(null)
let io, frame

const run = () => {
  const start = performance.now()
  const step = now => {
    const t = Math.min((now - start) / props.duration, 1)
    const eased = 1 - (1 - t) ** 3
    shown.value = String(Math.round(target * eased))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

onMounted(() => {
  if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    shown.value = match ? String(target) : props.value
    return
  }
  io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect() } }, { threshold: 0.4 })
  io.observe(el.value)
})
onBeforeUnmount(() => { io?.disconnect(); cancelAnimationFrame(frame) })
</script>

<template>
  <span ref="el" :aria-label="value">{{ prefix }}{{ shown }}{{ suffix }}</span>
</template>

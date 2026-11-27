<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { stations, lines } from '../data/content.js'
import { color } from '../data/colors.js'

const box = ref(null)
const W = ref(800)
const H = ref(400)
const active = ref(null)
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
let ro

onMounted(() => {
  ro = new ResizeObserver(() => { W.value = box.value.clientWidth; H.value = box.value.clientHeight })
  ro.observe(box.value)
})
onBeforeUnmount(() => ro?.disconnect())

const narrow = computed(() => W.value < 560)
const lw = computed(() => (W.value < 520 ? 8 : 10))

// Station position in pixels
const pos = key => {
  const [, , gx, gy] = stations[key]
  const mx = W.value < 520 ? 22 : 40, mt = 40, mb = 44
  return [mx + (gx / 3) * (W.value - 2 * mx), mt + (gy / 2) * (H.value - mt - mb)]
}

// Lines with an offset run alongside another line; they turn the corner at Zoho MCP
const pathFor = (keys, off = 0) => {
  let d = ''
  keys.forEach((k, i) => {
    let [x, y] = pos(k)
    if (off) { if (k === 'claude' || k === 'mcp') x += off; else y += off }
    if (i && off && keys[i - 1] === 'mcp') d += ` L${(pos('mcp')[0] + off).toFixed(1)},${y.toFixed(1)}`
    d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1)
  })
  return d
}

const drawn = computed(() => lines.map(l => ({
  ...l,
  ds: l.paths.map((p, j) => pathFor(p, j === 0 ? l.offset || 0 : 0)),
  opacity: active.value && active.value !== l.id ? 0.15 : 1,
})))

const dots = computed(() => Object.entries(stations).map(([k, [name, short, gx, gy]]) => {
  const [x, y] = pos(k)
  const tall = k === 'inv' || k === 'books' ? 10 : 0
  const wide = k === 'mcp' ? 10 : 0
  let anchor = gx === 0 ? 'start' : gx === 3 ? 'end' : 'middle'
  let lx = gx === 0 ? x - 9 : gx === 3 ? x + 9 + wide : x
  let ly = gy === 0 ? y - 18 : gy === 2 ? y + 34 : y - 18
  if (k === 'mcp') ly = y + 40
  if (k === 'creator') { anchor = 'start'; lx = x + 16; ly = y - 14 }
  return { k, x, y, tall, wide, anchor, lx, ly, label: narrow.value ? short : name }
}))

const runner = computed(() => active.value || 'blue')
const toggle = id => { active.value = active.value === id ? null : id }
</script>

<template>
  <section id="network" class="band">
    <div class="wrap">
      <h2 v-reveal class="section-title">How the systems I built connect</h2>
      <p class="section-intro mb-8">At Maduras Herbals, each app is a station and each coloured line is one area of my work. Choose a line to highlight it.</p>
      <div class="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-6">
        <div v-reveal class="bg-panel rounded-[20px] p-2">
          <div ref="box" class="relative h-[380px] md:h-[420px]">
            <svg class="absolute inset-0 size-full" role="img" aria-label="Map of the business apps Mohan connected at Maduras Herbals">
              <template v-for="(l, li) in drawn" :key="l.id">
                <path v-for="(d, j) in l.ds" :id="`p-${l.id}-${j}`" :key="j" :d="d" fill="none" :stroke="color[l.id]" :stroke-width="lw"
                  pathLength="1" stroke-linecap="round" stroke-linejoin="round" :opacity="l.opacity" class="draw transition-opacity" :style="{ animationDelay: `${li * 0.25}s` }" />
              </template>
              <circle v-if="!reduce" :key="runner" class="train" :r="lw * 0.75" fill="var(--color-panel)" :stroke="color[runner]" stroke-width="4">
                <animateMotion begin="1.8s" dur="8s" repeatCount="indefinite" keyPoints="0;1;1;0" keyTimes="0;.45;.55;1" calcMode="linear">
                  <mpath :href="`#p-${runner}-0`" />
                </animateMotion>
              </circle>
              <g v-for="s in dots" :key="s.k">
                <rect :x="s.x - 9" :y="s.y - 9" :width="18 + s.wide" :height="18 + s.tall" rx="9" fill="var(--color-panel)" stroke="var(--color-ink)" stroke-width="3.5" />
                <text :x="s.lx" :y="s.ly + (s.k !== 'mcp' && s.k !== 'creator' && s.y > H * 0.7 ? s.tall : 0)" :text-anchor="s.anchor"
                  class="font-sans font-bold text-sm fill-ink [paint-order:stroke] [stroke:var(--color-panel)] [stroke-width:5px] [stroke-linejoin:round]">{{ s.label }}</text>
              </g>
            </svg>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-1 gap-2.5 content-start">
          <button v-for="l in lines" :key="l.id" type="button" :aria-pressed="active === l.id" @click="toggle(l.id)"
            class="lift flex gap-3.5 items-start text-left bg-card border border-line rounded-[14px] px-4 py-3.5 cursor-pointer hover:border-ink"
            :style="active === l.id ? { borderColor: color[l.id], boxShadow: `inset 0 0 0 2px ${color[l.id]}` } : {}">
            <i class="w-7 h-2 rounded shrink-0 mt-2.5" :style="{ background: color[l.id] }"></i>
            <span><strong class="block text-base leading-snug">{{ l.name }}</strong><small class="block text-sm text-soft leading-snug mt-0.5">{{ l.desc }}</small></span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

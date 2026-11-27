// v-reveal: fades and slides an element in when it scrolls into view.
// Pass a number to delay it in milliseconds, e.g. v-reveal="120".
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observer = typeof window !== 'undefined' && 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target
          el.classList.add('is-shown')
          // clear the delay afterwards so hover effects respond instantly
          setTimeout(() => { el.style.transitionDelay = '' }, 700 + (parseInt(el.style.transitionDelay) || 0))
          observer.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px' })
  : null

export default {
  mounted(el, binding) {
    if (!observer || reduce()) return
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`
    observer.observe(el)
  },
  unmounted(el) { observer?.unobserve(el) },
}

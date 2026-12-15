export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Marks each [data-reveal] element once when it enters the screen; CSS does the animation.
export function watchReveals() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.dataset.in = ''
      io.unobserve(e.target)
    }
  }, { threshold: 0.12 })
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
  return () => io.disconnect()
}

// The pointer is the lamp: it lights the wall, and every frame casts its shadow away from it.
export function followLight() {
  if (reducedMotion() || !matchMedia('(pointer: fine)').matches) return () => {}
  let frame = 0
  const clamp = (n) => Math.max(-22, Math.min(22, n))
  const onScreen = (r) => r.bottom > 0 && r.top < innerHeight
  const move = (e) => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      // Read every position first, then write, so the browser lays out only once.
      const measure = (sel) => [...document.querySelectorAll(sel)].map((el) => [el, el.getBoundingClientRect()]).filter(([, r]) => onScreen(r))
      const walls = measure('.wall')
      const hung = measure('.hung')
      for (const [el, r] of walls) {
        el.style.setProperty('--lx', `${e.clientX - r.left}px`)
        el.style.setProperty('--ly', `${e.clientY - r.top}px`)
      }
      for (const [el, r] of hung) {
        el.style.setProperty('--sx', `${clamp((r.left + r.width / 2 - e.clientX) / 22)}px`)
        el.style.setProperty('--sy', `${clamp((r.top + r.height / 2 - e.clientY) / 22) + 8}px`)
      }
    })
  }
  addEventListener('pointermove', move, { passive: true })
  return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', move) }
}

import { useEffect, useRef, useState } from 'react'

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const clamp = (n, a = 0, b = 1) => Math.min(Math.max(n, a), b)
export const ease = (n) => n * n * (3 - 2 * n)
export const mix = (a, b, p) => a + (b - a) * p

// True once the element has entered the viewport.
export function useSeen(margin = '0px 0px -12% 0px') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, seen]
}

// Runs draw(ctx, width, height, seconds) on a crisp canvas, only while visible.
export function useCanvas(draw) {
  const ref = useRef(null)
  const fn = useRef(draw)
  fn.current = draw
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const still = reduced()
    let raf = 0, on = false, w = 0, h = 0
    const paint = (ms) => { if (w && h) fn.current(ctx, w, h, still ? 2.4 : ms / 1000) }
    const loop = (ms) => { paint(ms); if (on) raf = requestAnimationFrame(loop) }
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * d; cv.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      paint(performance.now())
    }
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting && !still
      cancelAnimationFrame(raf)
      if (on) raf = requestAnimationFrame(loop)
    })
    io.observe(cv)
    // With reduced motion there is no loop, so redraw when scrolling moves the scene.
    const redraw = () => paint(0)
    if (still) window.addEventListener('scroll', redraw, { passive: true })
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('scroll', redraw) }
  }, [])
  return ref
}

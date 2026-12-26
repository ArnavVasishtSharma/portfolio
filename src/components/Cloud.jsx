import { useEffect, useMemo, useRef } from 'react'
import { FIELDS } from '../content'
import { BOX, LETTERS } from '../lib/wordmark'
import { clamp, ease, mix, useCanvas } from '../lib/motion'

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 1.15

// Points spread evenly inside the letters, in 0..1 of the wordmark box.
function samplePoints(step) {
  const [bx, by, bw, bh] = BOX
  const c = document.createElement('canvas').getContext('2d')
  const paths = LETTERS.map((d) => new Path2D(d))
  const pts = []
  for (let y = by + step / 2; y < by + bh; y += step)
    for (let x = bx + step / 2; x < bx + bw; x += step)
      if (paths.some((p) => c.isPointInPath(p, x, y))) pts.push([(x - bx) / bw, (y - by) / bh])
  return pts
}

// The name breaks into points, and the points settle into the three fields I work in.
export default function Cloud() {
  const wrap = useRef(null)
  const labels = useRef([])
  const mouse = useRef([-9999, -9999])
  const clock = useRef({ t: 0, p: null })
  const pts = useMemo(() => samplePoints(window.innerWidth < 760 ? 34 : 24).map(([u, v]) => {
    const k = Math.floor(Math.random() * 3)
    return {
      u, v, k, gx: gauss(), gy: gauss(), gz: gauss(), d: Math.random() * 0.35, w: Math.random() * 6.3,
      f: 0.5 + Math.random() * 0.9, s: 0.7 + Math.random() * 0.9, c: hex(FIELDS[k].color), ox: 0, oy: 0, vx: 0, vy: 0,
    }
  }), [])

  const ref = useCanvas((c, w, h, t) => {
    const r = wrap.current.getBoundingClientRect()
    const goal = clamp(-r.top / (r.height - window.innerHeight)), k = clock.current
    const dt = clamp(t - k.t, 0, 0.033); k.t = t
    // Ease towards the scroll position, so a jumpy wheel still gives fluid motion.
    k.p = k.p === null || !dt ? goal : k.p + (goal - k.p) * (1 - Math.exp(-dt * 7))
    const p = k.p
    const tall = w < 760
    const at = tall ? [[0.5, 0.2], [0.5, 0.47], [0.5, 0.74]] : [[0.19, 0.4], [0.5, 0.52], [0.81, 0.38]]
    const pad = tall ? 14 : 18, ww = w - pad * 2, wh = (ww * BOX[3]) / BOX[2], top = (h - wh) / 2
    const cell = (ww / BOX[2]) * (tall ? 34 : 24)
    const [mx, my] = mouse.current
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h)
    const m = mouse.current, mvx = clamp((mx - m.px) / (dt || 1), -1500, 1500) || 0, mvy = clamp((my - m.py) / (dt || 1), -1500, 1500) || 0
    m.px = mx; m.py = my
    const reach = tall ? 90 : 170, damp = Math.exp(-dt * 2.6)
    // Each field is a slowly turning 3D cloud with its own speed and tilt.
    const turn = [0, 1, 2].map((i) => {
      const a = t * (0.2 + i * 0.035) * (i === 1 ? -1 : 1) + i, b = 0.35 + Math.sin(t * 0.17 + i * 2) * 0.22
      return [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), 1 + Math.sin(t * 0.55 + i * 2.1) * 0.05]
    })
    const rx = tall ? w * 0.27 : w * 0.105, ry = tall ? h * 0.075 : h * 0.165
    for (const o of pts) {
      const e = ease(clamp((p * 1.55 - 0.12 - o.d) / 0.62))
      const [ax, ay] = at[o.k], [ca, sa, cb, sb, br] = turn[o.k]
      // Points wander along smooth loops that never line up, like drifting dust.
      const wx = o.gx + Math.sin(t * o.f * 0.7 + o.w + o.gy * 2) * 0.15 + Math.sin(t * 0.31 + o.gz * 3) * 0.1
      const wy = o.gy + Math.cos(t * o.f * 0.6 + o.w * 1.7 + o.gz * 2) * 0.17 + Math.sin(t * 0.27 + o.gx * 3) * 0.1
      const x3 = wx * ca + o.gz * sa, z1 = o.gz * ca - wx * sa
      const y3 = wy * cb - z1 * sb, z = z1 * cb + wy * sb
      const depth = 3.4 / (3.4 - z)
      const cx = ax * w + x3 * rx * br * depth, cy = ay * h + y3 * ry * br * depth
      const arc = Math.sin(e * Math.PI), sw = o.w + e * 2.4 + Math.sin(t * 0.4 + o.w) * 0.3
      const tx = mix(pad + o.u * ww, cx, e) + Math.cos(sw) * arc * w * 0.075
      const ty = mix(top + o.v * wh, cy, e) + Math.sin(sw) * arc * h * 0.17
      // The pointer stirs them; a soft spring brings them home.
      if (dt) {
        const dx = tx + o.ox - mx, dy = ty + o.oy - my, q = Math.hypot(dx, dy)
        if (q < reach) {
          const f = (1 - q / reach) ** 2
          o.vx += ((dx / (q || 1)) * 1500 - (dy / (q || 1)) * 420 + mvx * 2.4) * f * dt
          o.vy += ((dy / (q || 1)) * 1500 + (dx / (q || 1)) * 420 + mvy * 2.4) * f * dt
        }
        o.vx = (o.vx - o.ox * 9 * dt) * damp; o.vy = (o.vy - o.oy * 9 * dt) * damp
        o.ox += o.vx * dt; o.oy += o.vy * dt
      }
      const s = mix(cell * 0.86, (tall ? 2.3 : 3.1) * o.s * depth, e), x = tx + o.ox, y = ty + o.oy
      c.globalAlpha = mix(1, clamp(0.35 + (z + 1.1) * 0.32, 0.25, 1), e)
      c.fillStyle = `rgb(${o.c.map((v) => Math.round(mix(255, v, e))).join()})`
      if (e < 0.04) c.fillRect(x - s / 2, y - s / 2, s, s)
      else { c.beginPath(); c.arc(x, y, s * 0.56, 0, 6.2832); c.fill() }
    }
    c.globalAlpha = 1
    labels.current.forEach((el, i) => {
      if (!el) return
      const a = ease(clamp((p - 0.6 - i * 0.05) / 0.12))
      el.style.left = tall ? '14px' : `${at[i][0] * w - w * 0.115}px`
      el.style.top = `${at[i][1] * h + (tall ? h * 0.095 : h * 0.275)}px`
      el.style.opacity = a
      el.style.transform = `translateY(${(1 - a) * 24}px)`
    })
  })

  useEffect(() => {
    const f = (e) => {
      if (e.pointerType === 'touch') return
      const b = ref.current.getBoundingClientRect()
      mouse.current = [e.clientX - b.left, e.clientY - b.top]
    }
    window.addEventListener('pointermove', f, { passive: true })
    return () => window.removeEventListener('pointermove', f)
  }, [ref])

  return (
    <section className="cloud" ref={wrap} aria-label="What I work on">
      <div className="stage">
        <canvas ref={ref} aria-hidden="true" />
        {FIELDS.map((f, i) => (
          <div className="field" key={f.name} ref={(el) => { labels.current[i] = el }}>
            <h2>{f.name}</h2><p>{f.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

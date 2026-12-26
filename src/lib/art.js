// One moving drawing per project. Each explains what the project does.
import { clamp, ease, mix } from './motion'

const INK = '#000'
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, Math.max(r, 0), 0, 7); c.fill() }

// Three organizations, three separate lanes: document, chunks, vectors, and a query that stays in its lane.
export function cortexa(c, w, h, t) {
  c.fillStyle = '#93A1FF'; c.fillRect(0, 0, w, h)
  const lane = h / 3, active = Math.floor(t / 3) % 3, p = (t % 3) / 3
  for (let r = 0; r < 3; r++) {
    const y = lane * (r + 0.5), on = r === active
    if (on) { c.fillStyle = '#2B3796'; c.fillRect(0, lane * r, w, lane) }
    c.fillStyle = c.strokeStyle = on ? '#C9D0FF' : INK
    const s = lane * 0.42, x0 = w * 0.05
    c.lineWidth = Math.max(2, h * 0.007)
    c.beginPath()
    c.moveTo(x0, y - s / 2); c.lineTo(x0 + s * 0.5, y - s / 2); c.lineTo(x0 + s * 0.78, y - s * 0.22)
    c.lineTo(x0 + s * 0.78, y + s / 2); c.lineTo(x0, y + s / 2); c.closePath(); c.stroke()
    for (let k = 0; k < 3; k++) c.fillRect(x0 + s * 0.18, y - s * 0.06 + k * s * 0.15, s * (k === 2 ? 0.25 : 0.42), Math.max(1.5, h * 0.006))
    const q = lane * 0.2
    for (let k = 0; k < 5; k++) {
      const pop = on ? clamp(p * 5 - k * 0.22) : 1
      const z = q * ease(pop)
      c.fillRect(w * 0.27 + k * w * 0.055 + (q - z) / 2, y - z / 2, z, z)
    }
    const near = [], cx = w * 0.79, cy = y
    for (let k = 0; k < 34; k++) {
      const x = w * (0.62 + rnd(k + r * 50) * 0.34), yy = y + (rnd(k * 3 + r * 70) - 0.5) * lane * 0.72
      const app = on ? clamp(p * 5 - 1.3 - k * 0.025) : 1
      dot(c, x, yy, h * 0.0085 * app)
      near.push([Math.hypot(x - cx, yy - cy), x, yy])
    }
    if (on) {
      const g = ease(clamp(p * 5 - 2.6))
      near.sort((a, b) => a[0] - b[0])
      c.lineWidth = Math.max(1.5, h * 0.006)
      for (const [, x, yy] of near.slice(1, 5)) {
        c.beginPath(); c.moveTo(cx, cy); c.lineTo(mix(cx, x, g), mix(cy, yy, g)); c.stroke()
        dot(c, x, yy, h * 0.0085 + h * 0.008 * g)
      }
      c.fillStyle = '#fff'; dot(c, cx, cy, h * 0.022 * ease(clamp(p * 5 - 2.2)))
    }
  }
}

// A turbofan seen from the front. The outer ring is the life it has left.
export function prognosys(c, w, h, t) {
  c.fillStyle = '#4FD6A6'; c.fillRect(0, 0, w, h)
  const R = Math.min(w, h) * 0.4, cycle = (t % 12) / 12, left = 1 - cycle
  c.save(); c.translate(w / 2, h / 2)
  const wobble = Math.max(0, cycle - 0.6) * R * 0.05
  c.translate(Math.sin(t * 31) * wobble, Math.cos(t * 27) * wobble)
  c.fillStyle = INK; dot(c, 0, 0, R)
  c.rotate(t * 0.9)
  c.fillStyle = '#4FD6A6'
  const n = 20
  for (let k = 0; k < n; k++) {
    c.save(); c.rotate((k / n) * Math.PI * 2)
    c.beginPath()
    c.moveTo(R * 0.24, 0)
    c.bezierCurveTo(R * 0.45, -R * 0.02, R * 0.7, R * 0.08, R * 0.93, R * 0.25)
    c.lineTo(R * 0.96, R * 0.1)
    c.bezierCurveTo(R * 0.72, -R * 0.06, R * 0.45, -R * 0.09, R * 0.24, -R * 0.05)
    c.fill(); c.restore()
  }
  c.fillStyle = INK; dot(c, 0, 0, R * 0.25)
  c.strokeStyle = '#4FD6A6'; c.lineWidth = R * 0.035; c.lineCap = 'round'
  c.beginPath(); for (let a = 0; a < 9; a += 0.2) c.lineTo(Math.cos(a) * a * R * 0.018, Math.sin(a) * a * R * 0.018); c.stroke()
  c.restore()
  c.lineCap = 'butt'; c.lineWidth = R * 0.07; c.strokeStyle = INK
  c.beginPath(); c.arc(w / 2, h / 2, R * 1.14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left); c.stroke()
}

// Every circle is a customer, sized by risk. They sort themselves; the riskiest step forward.
export function churn(c, w, h, t) {
  c.fillStyle = '#FFBC4B'; c.fillRect(0, 0, w, h)
  const cols = w > h ? 12 : 9, rows = Math.round((cols * h) / w), n = cols * rows
  const pad = w * 0.05, gx = (w - pad * 2) / cols, gy = (h - pad * 2) / rows
  const p = (t % 9) / 9
  const s = ease(clamp(p * 5 - 0.8)) * (1 - ease(clamp(p * 9 - 8)))
  const ids = Array.from({ length: n }, (_, i) => i)
  const risk = ids.map((i) => rnd(i + 9) ** 2.2)
  const rank = []
  ids.slice().sort((a, b) => risk[b] - risk[a]).forEach((id, i) => { rank[id] = i })
  for (const i of ids) {
    const at = (k) => [pad + gx * ((k % cols) + 0.5), pad + gy * (Math.floor(k / cols) + 0.5)]
    const [x0, y0] = at(i), [x1, y1] = at(rank[i])
    const r = Math.min(gx, gy) * mix(0.1, 0.46, risk[i])
    const x = mix(x0, x1, s), y = mix(y0, y1, s)
    c.fillStyle = INK; dot(c, x, y, r)
    if (rank[i] < cols) { c.fillStyle = '#fff'; dot(c, x, y, r * 0.52 * s) }
  }
}

// A conversation: the student's voice, then the tutor's.
export function voice(c, w, h, t) {
  c.fillStyle = '#fff'; c.fillRect(0, 0, w, h)
  const turn = Math.floor(t / 3.2) % 2, p = (t % 3.2) / 3.2
  const env = ease(clamp(p * 6)) * (1 - ease(clamp(p * 6 - 5)))
  const n = 44, gap = (w * 0.9) / n
  for (let k = 0; k < n; k++) {
    const u = k / (n - 1)
    const a = Math.abs(Math.sin(u * 9 + t * (turn ? 3.1 : 4.6)) * Math.sin(u * 23 - t * 5.2)) * Math.sin(u * Math.PI)
    const v = h * (0.012 + 0.27 * a * env)
    c.fillStyle = turn ? '#5B6CF0' : INK
    c.beginPath(); c.roundRect(w * 0.05 + k * gap, h * 0.44 - v, gap * 0.56, v * 2, gap * 0.28); c.fill()
  }
  const size = Math.min(w * 0.1, h * 0.13)
  c.font = `650 ${size}px "Archivo Variable", sans-serif`
  c.fillStyle = turn ? '#5B6CF0' : INK
  c.textAlign = turn ? 'right' : 'left'
  c.globalAlpha = clamp(p * 6)
  c.fillText(turn ? 'Arre wah!' : 'Kal exam hai.', turn ? w * 0.95 : w * 0.05, h * 0.92)
  c.globalAlpha = 1; c.textAlign = 'left'
}

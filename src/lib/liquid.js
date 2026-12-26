// The liquid that follows the pointer on the first screen.
// The pointer leaves a trail of soft drops. Drops that touch melt together, drift
// a little and shrink away. Inside the liquid the page turns to night: the letters
// fill with flowing light in the three field colours, and points drift around them.
import { BOX, LETTERS } from './wordmark'

const MAX = 96 // drops alive at once
const PAD = 420 // room around the letters for their glow, in wordmark units

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`

const NOISE = `
float h2(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }`

// Adds up all drops into one smooth height. Drawn small: it has no fine detail to lose.
const FIELD = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform vec3 drop[${MAX}]; uniform int count; uniform float asp, t;
${NOISE}
void main(){
  vec2 q = vec2(v.x*asp, v.y);
  q += (vec2(n2(q*2.6+vec2(t*.22,0.)), n2(q*2.6+vec2(7.,-t*.2)))-.5)*.11;
  float s = 0.;
  for(int i=0;i<count;i++){
    vec2 d = q-drop[i].xy; float r = drop[i].z, k = max(1.-dot(d,d)/(r*r), 0.);
    s += k*k*k;
  }
  o = vec4(s,0.,0.,1.);
}`

const SHOW = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D field, word; uniform vec4 rect; uniform vec2 at; uniform float asp, t, waspect, px;
${NOISE}
const vec3 A = vec3(.42,.48,1.), B = vec3(1.,.70,.24), C = vec3(.22,.86,.63);
float cubic(vec2 uv){ // smooth enlargement, so the edge is a true curve at any screen size
  vec2 n = vec2(textureSize(field,0)), p = uv*n-.5, i = floor(p), f = p-i;
  vec2 w0 = (1.-f)*(1.-f)*(1.-f)/6., w1 = (4.-6.*f*f+3.*f*f*f)/6., w3 = f*f*f/6., w2 = 1.-w0-w1-w3;
  vec2 g0 = w0+w1, g1 = w2+w3, a = (i+w1/g0-.5)/n, b = (i+w3/g1+1.5)/n;
  return g0.y*(g0.x*texture(field,a).r+g1.x*texture(field,vec2(b.x,a.y)).r)
       + g1.y*(g0.x*texture(field,vec2(a.x,b.y)).r+g1.x*texture(field,b).r);
}
vec3 light(vec2 g){
  vec2 q = vec2(n2(g*.9+t*.10), n2(g*.9+5.2-t*.08));
  vec2 r = vec2(n2(g*1.1+q*2.4+vec2(1.7,9.2)+t*.13), n2(g*1.1+q*2.4+vec2(8.3,2.8)-t*.11));
  float a = smoothstep(.42,.72,r.x+.12*sin(g.x*1.1+t*.2)), b = smoothstep(.44,.74,r.y+.12*sin(g.x*.8+2.4-t*.17));
  vec3 c = mix(mix(A, C, a), B, b*(1.-a*.35));
  float s = (r.x*1.3+r.y+q.x*.6)*13.; // silk threads that follow the flow
  float fine = .5+.5*sin(s*3.1416);
  c *= .72+.42*fine;
  return c + vec3(.95,.97,1.)*pow(fine,7.)*.38*smoothstep(.35,.7,q.y+.12);
}
vec3 dust(vec2 q, float n, float seed){ // points that wander, sized and lit by distance
  vec2 g = q*n + seed + vec2(t*.09, sin(t*.11+seed)*.5);
  vec2 id = floor(g), f = fract(g)-.5; float h = h2(id+seed), h3 = h2(id*1.7+seed+3.);
  vec2 off = vec2(sin(t*(.3+h*.5)+h*40.), cos(t*(.25+h3*.5)+h3*40.))*.24;
  float r = .022+.05*h3*h3, d = length(f-off), e = n*px, halo = max(1.-d/.25,0.);
  float tw = .5+.5*sin(t*(.7+h*1.2)+h*30.);
  return (h<.6?A:h<.8?C:B)*step(.3,h)*(.35+.65*tw)*(smoothstep(r+e,r-e,d)+.3*halo*halo*halo);
}
void main(){
  float m = cubic(v), fw = max(fwidth(m)*.75, 1e-4);
  float mask = smoothstep(.2-fw, .2+fw, m);
  if(mask < .002){ o = vec4(0.); return; }
  vec2 q = vec2(v.x*asp, 1.-v.y), par = (at-vec2(asp*.5,.5))*.05;
  vec3 col = dust(q+par*.4, 26., 2.)*.5 + dust(q+par*.9, 17., 21.)*.8 + dust(q+par*1.6, 10., 47.);
  vec2 w = (vec2(v.x, 1.-v.y)-rect.xy)/rect.zw;
  if(w.x>0. && w.x<1. && w.y>0. && w.y<1.){
    vec2 k = texture(word, w).rg; float aw = max(fwidth(k.r)*.7, .01);
    float inside = smoothstep(.5-aw, .5+aw, k.r);
    vec2 g = vec2(w.x*waspect, w.y)*1.7;
    vec3 l = k.g > .01 || inside > 0. ? light(g) : vec3(0.);
    col = mix(col + l*k.g*k.g*.6, l*(.86+.3*smoothstep(.75,.35,k.g)), inside);
  }
  o = vec4(col*mask, mask);
}`

// Letters drawn once: red holds their shape, green a wide blur used for the glow.
function wordTexture() {
  const W = 2048, H = Math.round((W * (BOX[3] + PAD * 2)) / (BOX[2] + PAD * 2)), k = W / (BOX[2] + PAD * 2)
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H
  const c = cv.getContext('2d', { willReadFrequently: true })
  c.setTransform(k, 0, 0, k, (PAD - BOX[0]) * k, (PAD - BOX[1]) * k)
  LETTERS.forEach((d) => c.fill(new Path2D(d)))
  const px = c.getImageData(0, 0, W, H).data, n = W * H
  let b = new Float32Array(n); for (let i = 0; i < n; i++) b[i] = px[i * 4 + 3] / 255
  const sharp = b
  const pass = (src, len, rows, sn, sm, r) => { // running average along one axis, zero outside
    const out = new Float32Array(n)
    for (let j = 0; j < rows; j++) {
      let s = 0
      for (let i = 0; i < r; i++) s += src[j * sm + i * sn]
      for (let i = 0; i < len; i++) {
        if (i + r < len) s += src[j * sm + (i + r) * sn]
        if (i - r - 1 >= 0) s -= src[j * sm + (i - r - 1) * sn]
        out[j * sm + i * sn] = s / (2 * r + 1)
      }
    }
    return out
  }
  for (let i = 0; i < 3; i++) b = pass(pass(b, W, H, 1, W, 26), H, W, W, 1, 26)
  const out = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) { out[i * 2] = sharp[i]; out[i * 2 + 1] = b[i] }
  return { W, H, out }
}

export function liquid(canvas, hero, svg) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false })
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return () => {}
  const make = (frag) => {
    const pr = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s)
    }
    gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null
    const u = {}, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS)
    for (let i = 0; i < n; i++) { const x = gl.getActiveUniform(pr, i).name; u[x.replace('[0]', '')] = gl.getUniformLocation(pr, x) }
    return { pr, u }
  }
  const field = make(FIELD), show = make(SHOW)
  if (!field || !show) return () => {}
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const tex = (inner, w, h, fmt, type, data) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, inner, w, h, 0, fmt, type, data)
    for (const [k, x] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}`], gl[x])
    return t
  }
  const wt = wordTexture()
  const word = tex(gl.RG16F, wt.W, wt.H, gl.RG, gl.FLOAT, wt.out)

  let buf = null, sw = 0, sh = 0, w = 0, h = 0, rect = [0, 0, 1, 1]
  const size = () => {
    const b = hero.getBoundingClientRect(), s = svg.getBoundingClientRect()
    if (!b.width || !b.height) return
    const d = Math.min(window.devicePixelRatio || 1, 2)
    w = b.width; h = b.height; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
    const o = (s.width / BOX[2]) * PAD
    rect = [(s.left - b.left - o) / w, (s.top - b.top - o) / h, (s.width + o * 2) / w, (s.height + o * 2) / h]
    if (buf) { gl.deleteTexture(buf.t); gl.deleteFramebuffer(buf.f) }
    sh = 220; sw = Math.round((sh * w) / h)
    const t = tex(gl.RGBA16F, sw, sh, gl.RGBA, gl.HALF_FLOAT, null), f = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0)
    buf = { t, f }
  }

  const drops = [], data = new Float32Array(MAX * 3)
  let raf = 0, last = 0, visible = true, hint = 0, used = false
  let target = null, head = null, vel = [0, 0], dropped = null, presence = 0, look = [0, 0]
  const smooth = (n) => { const x = Math.min(Math.max(n, 0), 1); return x * x * (3 - 2 * x) }

  // One small step. Coordinates are in screen heights, y down.
  const step = (dt, now, base) => {
    if (target) {
      if (!head) { head = target.slice(); vel = [0, 0]; dropped = head.slice() }
      for (let i = 0; i < 2; i++) { // critically damped spring: follows closely, never jerks
        vel[i] += ((target[i] - head[i]) * 190 - vel[i] * 27.5) * dt
        head[i] += vel[i] * dt
      }
      const gap = base * (0.26 + Math.hypot(vel[0], vel[1]) * 0.03), d = Math.hypot(head[0] - dropped[0], head[1] - dropped[1])
      if (d > gap) {
        if (drops.length >= MAX - 1) drops.shift()
        const a = Math.random() * 6.283
        drops.push({ x: head[0], y: head[1], vx: vel[0] * 0.1 + Math.cos(a) * 0.018, vy: vel[1] * 0.1 + Math.sin(a) * 0.018, age: 0, life: 1.5 + Math.random() * 0.9, r: base * (0.92 + Math.random() * 0.2) })
        dropped = head.slice()
      }
    }
    presence += ((target ? 1 : 0) - presence) * (1 - Math.exp(-dt * (target ? 5 : 3)))
    if (presence < 0.01 && !target) { presence = 0; head = null }
    const slow = Math.exp(-dt * 1.5)
    for (let i = drops.length - 1; i >= 0; i--) {
      const o = drops[i]
      o.age += dt * (i < drops.length - MAX + 22 ? 3 : 1) // hurry the oldest along when it gets crowded
      if (o.age > o.life) { drops.splice(i, 1); continue }
      o.vx *= slow; o.vy *= slow
      o.x += (o.vx + Math.sin(now * 0.8 + o.y * 7) * 0.012) * dt
      o.y += (o.vy + Math.cos(now * 0.7 + o.x * 6) * 0.012 + 0.008) * dt
    }
  }

  const frame = (ms) => {
    const total = Math.min((ms - last) / 1000 || 0.016, 0.1), now = (ms / 1000) % 1000; last = ms
    const base = w > h ? 0.165 : 0.092
    if (hint) { // one slow sweep on load, so people discover the effect
      const k = (ms - hint) / 2100
      if (k > 1 || used) { hint = 0; if (!used) target = null } else {
        const e = smooth(k)
        target = [((rect[0] + rect[2] * (0.16 + 0.68 * e)) * w) / h, rect[1] + rect[3] * (0.5 + 0.17 * Math.sin(e * 7.5))]
      }
    }
    const n = Math.ceil(total / 0.009) // fixed small steps keep the motion even when a frame is late
    for (let i = 0; i < n; i++) step(total / n, now, base)
    if (head) look = [look[0] + (head[0] - look[0]) * 0.06, look[1] + (head[1] - look[1]) * 0.06]
    let c = 0
    const put = (x, y, r) => { data[c * 3] = x; data[c * 3 + 1] = 1 - y; data[c * 3 + 2] = r; c++ }
    if (head && presence > 0) put(head[0], head[1], Math.max(base * 1.12 * presence * (1 + 0.05 * Math.sin(now * 2.1)), 1e-3))
    for (const o of drops) {
      const r = o.r * smooth(o.age / 0.35) * (1 - smooth((o.age - o.life * 0.3) / (o.life * 0.7)))
      if (r > 0.002 && c < MAX) put(o.x, o.y, r)
    }
    gl.disable(gl.BLEND)
    gl.useProgram(field.pr); gl.viewport(0, 0, sw, sh); gl.bindFramebuffer(gl.FRAMEBUFFER, buf.f)
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null)
    gl.uniform3fv(field.u.drop, data); gl.uniform1i(field.u.count, c)
    gl.uniform1f(field.u.asp, w / h); gl.uniform1f(field.u.t, now)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.useProgram(show.pr); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height)
    gl.bindTexture(gl.TEXTURE_2D, buf.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, word)
    gl.uniform1i(show.u.field, 0); gl.uniform1i(show.u.word, 1); gl.uniform4fv(show.u.rect, rect); gl.uniform2fv(show.u.at, look)
    gl.uniform1f(show.u.asp, w / h); gl.uniform1f(show.u.t, now); gl.uniform1f(show.u.waspect, wt.W / wt.H); gl.uniform1f(show.u.px, 1 / canvas.height)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    raf = visible && (c || target || hint) ? requestAnimationFrame(frame) : 0
  }
  const wake = () => { if (!raf && visible && buf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  const move = (e) => {
    used = true
    const b = hero.getBoundingClientRect()
    target = [(e.clientX - b.left) / h, (e.clientY - b.top) / h]
    wake()
  }
  const leave = () => { target = null }
  const ro = new ResizeObserver(() => { size(); wake() }); ro.observe(hero)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) { cancelAnimationFrame(raf); raf = 0; target = null } else wake() })
  io.observe(hero)
  hero.addEventListener('pointermove', move, { passive: true })
  for (const n of ['pointerleave', 'pointercancel']) hero.addEventListener(n, leave)
  const timer = setTimeout(() => { if (!used && window.scrollY < 80) { size(); hint = performance.now(); wake() } }, 1500)
  return () => {
    clearTimeout(timer); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
    hero.removeEventListener('pointermove', move)
    for (const n of ['pointerleave', 'pointercancel']) hero.removeEventListener(n, leave)
  }
}

import { useEffect, useRef } from 'react'

export default function ParticleField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let particles = []
    let animationId
    const mouse = { x: 0, y: 0 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function initParticles() {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const count = Math.min(110, Math.max(50, Math.floor((w * h) / 16000)))
      particles = Array.from({ length: count }).map(() => {
        const depth = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          depth,
          size: 0.5 + depth * 1.7,
          speed: 0.04 + depth * 0.13,
          angle: Math.random() * Math.PI * 2,
          amber: Math.random() > 0.88,
          opacity: 0.12 + depth * 0.38,
        }
      })
    }

    function resize() {
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initParticles()
    }

    function onMouseMove(e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    function draw() {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        if (!reduceMotion) {
          p.x += Math.cos(p.angle) * p.speed
          p.y += Math.sin(p.angle) * p.speed * 0.6 - p.speed * 0.08
          if (p.x < -12) p.x = w + 12
          if (p.x > w + 12) p.x = -12
          if (p.y < -12) p.y = h + 12
          if (p.y > h + 12) p.y = -12
        }
        const px = p.x + mouse.x * p.depth * 14
        const py = p.y + mouse.y * p.depth * 14
        ctx.beginPath()
        ctx.fillStyle = p.amber
          ? `rgba(242,169,59,${p.opacity})`
          : `rgba(94,234,212,${p.opacity})`
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fill()
      })
      animationId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    draw()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

function clamp01(n) {
  return Math.min(Math.max(n, 0), 1)
}

function mapRange(progress, start, end) {
  return clamp01((progress - start) / (end - start))
}

export default function About() {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return
    let rafId = null

    const update = () => {
      const rect = outer.getBoundingClientRect()
      const vh = window.innerHeight
      const pinDistance = outer.offsetHeight - vh

      if (rect.top > 0) {
        inner.style.position = 'relative'
        inner.style.top = ''
        inner.style.left = ''
        inner.style.width = ''
      } else if (rect.bottom <= vh) {
        inner.style.position = 'absolute'
        inner.style.top = `${Math.max(pinDistance, 0)}px`
        inner.style.left = '0'
        inner.style.width = '100%'
      } else {
        inner.style.position = 'fixed'
        inner.style.top = '0'
        inner.style.left = '0'
        inner.style.width = '100%'
      }

      const scrolled = -rect.top
      const p = pinDistance > 0 ? clamp01(scrolled / pinDistance) : 0
      setProgress(p)
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const photoP = mapRange(progress, 0.0, 0.18)
  const headingP = mapRange(progress, 0.15, 0.3)
  const dividerP = mapRange(progress, 0.24, 0.34)
  const para1P = mapRange(progress, 0.3, 0.52)
  const para2P = mapRange(progress, 0.48, 0.68)
  const linkP = mapRange(progress, 0.64, 0.8)

  return (
    <section id="about" className="relative z-10" ref={outerRef} style={{ height: '300vh' }}>
      <div
        ref={innerRef}
        className="h-screen flex items-center overflow-hidden"
        style={{ perspective: '1200px', zIndex: 20, width: '100%', paddingRight: '19vw' }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '3rem',
            flexWrap: 'wrap',
            width: '100%',
            transform: 'translateY(-56px)',
          }}
        >
          {/* Text — left, own independent left padding */}
          <div style={{ flex: '1 1 420px', minWidth: 0, paddingLeft: '6vw' }}>
            <h2
              className="text-[30px] font-display font-semibold italic tracking-[-0.03em] text-text"
              style={{ opacity: headingP, transform: `translateY(${(1 - headingP) * 24}px)` }}
            >
              About Me
            </h2>

            <div
              className="mt-3 h-px w-16"
              style={{
                background: 'var(--hero-accent)',
                opacity: dividerP,
                transform: `scaleX(${dividerP})`,
                transformOrigin: 'left center',
              }}
            />

            <div className="mt-5 max-w-[600px] space-y-5 text-[16px] leading-[1.85] text-text">
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  opacity: para1P,
                  transform: `translateY(${(1 - para1P) * 24}px)`,
                }}
              >
                Hi, I&apos;m <span className="text-text">Arnav</span> — a final-year B.Tech CSE student focused on
                Artificial Intelligence and Machine Learning. I research and build ML systems: designing model
                architectures, improving performance, and shipping practical applications.
              </p>
              <p
                className="mt-4"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  opacity: para2P,
                  transform: `translateY(${(1 - para2P) * 24}px)`,
                }}
              >
                I&apos;ve interned at <span className="text-text">Samsung PRISM (R&amp;D)</span> and
                <span className="text-text"> HCLTech</span>, where I gained hands-on experience in applied research and
                product engineering.
              </p>
            </div>

            <div
              className="mt-5"
              style={{ opacity: linkP, transform: `translateY(${(1 - linkP) * 16}px)` }}
            >
              
                <a
                  href="mailto:www.arnav.vsh007@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm no-underline hover:underline"
                  style={{ color: 'var(--hero-accent)', fontFamily: 'system-ui' }}
                >
                For more details, contact me <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Photo — pushed toward the right, distance controlled by outer paddingRight */}
          <div
            style={{
              flex: '0 0 240px',
              width: 240,
              marginTop: 20,
              marginLeft: 'auto',
              opacity: photoP,
              transform: `translateX(${(1 - photoP) * 160}px) rotateY(${(1 - photoP) * 85}deg)`,
              transformOrigin: 'left center',
            }}
          >
            <div
              className="relative rounded-2xl overflow-hidden border border-panel-border bg-panel"
              style={{ width: 320, height: 320 }}
            >
              <div
                className="absolute inset-0 flex items-center justify-center text-3xl font-semibold text-text"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                AS
              </div>
              <img
                src="/profile2.jpeg"
                alt="Arnav Vasisht Sharma"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
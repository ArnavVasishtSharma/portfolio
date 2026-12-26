import { useEffect, useRef, useState } from 'react'
import { Timeline } from '../ui/Timeline'
import { EXPERIENCE } from '../../data/content'

function clamp01(n) {
  return Math.min(Math.max(n, 0), 1)
}

function mapRange(progress, start, end) {
  return clamp01((progress - start) / (end - start))
}

function ExperienceIntro() {
  const headingRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = headingRef.current
    if (!el) return
    let rafId = null

    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const end = vh * 0.18
      const p = clamp01((start - rect.top) / (start - end))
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

  const startSize = 110
  const endSize = 34
  const endTranslateX = -38

  const fontSize = startSize - progress * (startSize - endSize)
  const translateX = progress * endTranslateX
  const underlineP = mapRange(progress, 0.55, 0.78)

  const entranceP = mapRange(progress, 0, 0.2)
  const entranceLift = (1 - entranceP) * 24

  return (
    <div
      className="flex flex-col items-center"
      style={{ minHeight: '55vh', justifyContent: 'flex-end', paddingBottom: '4px' }}
    >
      <h2
        ref={headingRef}
        className="font-display font-semibold italic tracking-[-0.02em] whitespace-nowrap"
        style={{
          fontSize: `${fontSize}px`,
          color: 'var(--text)',
          opacity: entranceP,
          transform: `translateX(${translateX}vw) translateY(${entranceLift}px)`,
        }}
      >
        Experience Log
      </h2>
      <div
        className="h-[3px]"
        style={{
          width: `${fontSize * 2.6}px`,
          background: 'var(--hero-accent)',
          opacity: entranceP,
          transform: `translateX(${translateX}vw) translateY(${entranceLift}px) scaleX(${underlineP})`,
          transformOrigin: 'left center',
          marginTop: `${fontSize * 0.18}px`,
        }}
      />
    </div>
  )
}

// Louder reveal: bigger lift, a scale-up from slightly smaller, and an
// unblur — three cues stacked instead of one, still raw scroll-scrubbed
// (no CSS transition), so it stays snappy rather than mushy.
function EntryReveal({ children }) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let rafId = null

    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.95
      const end = vh * 0.55
      const p = clamp01((start - rect.top) / (start - end))
      setProgress(p)
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const lift = (1 - progress) * 64
  const scale = 0.9 + progress * 0.1
  const blur = (1 - progress) * 7

  return (
    <div
      ref={ref}
      style={{
        opacity: progress,
        transform: `translateY(${lift}px) scale(${scale})`,
        filter: `blur(${blur}px)`,
        transformOrigin: 'left center',
      }}
    >
      {children}
    </div>
  )
}

export default function Experience() {
  const data = EXPERIENCE.map((e) => ({
    title: e.time,
    content: (
      <EntryReveal>
        <div className="font-display text-[20px] font-semibold" style={{ color: 'var(--text)' }}>
          {e.org}
        </div>
        <div className="font-mono text-[13px] mt-1" style={{ color: 'var(--amber)' }}>
          {e.role}
        </div>
        <p
          className="text-[14px] mt-4 leading-[1.75] max-w-[520px]"
          style={{ color: 'var(--text-muted)', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {e.detail}
        </p>
      </EntryReveal>
    ),
  }))

  return (
    <section id="experience" className="relative z-10">
      <ExperienceIntro />
      <Timeline data={data} hideHeading />
    </section>
  )
}
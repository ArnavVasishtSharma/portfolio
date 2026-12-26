import { useEffect, useRef, useState } from 'react'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { StackedCards } from '../ui/GlassCards'

const CONTACT = {
  github: 'https://github.com/ArnavVasishtSharma',
  linkedin: 'https://www.linkedin.com/in/arnavvasishtsharma/',
  email: 'arnav.vsh007@gmail.com',
}

const DOT_GRID =
  "absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"

function clamp01(n) {
  return Math.min(Math.max(n, 0), 1)
}

function mapRange(progress, start, end) {
  return clamp01((progress - start) / (end - start))
}

function TiltPreview({ progress }) {
  const rotate = 20 - progress * 20
  const scale = 1.05 - progress * 0.05
  const scrollBoxRef = useRef(null)
  // Only mount the GSAP-driven cards once the tilt/scale has essentially
  // finished, so ScrollTrigger never measures a still-transforming ancestor.
  const settled = progress > 0.97

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ perspective: '1000px' }}
    >
      <div
        style={{
          transform: `rotateX(${rotate}deg) scale(${scale})`,
          boxShadow:
            '0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003',
        }}
        className="max-w-5xl mx-auto h-[75%] w-[92%] border-4 border-[#6C6C6C] p-2 md:p-6 bg-[#222222] rounded-[30px]"
      >
        <div ref={scrollBoxRef} className="h-full w-full overflow-auto rounded-2xl bg-gray-100">
          {settled ? (
            <StackedCards scrollContainerRef={scrollBoxRef} />
          ) : (
            <div
              className="h-full w-full flex items-center justify-center"
              style={{ background: '#0a0a0a', color: 'rgba(255,255,255,0.35)' }}
            >
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', letterSpacing: '0.08em' }}>
                loading projects…
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const CONTACT_LINKS = [
  { label: 'LinkedIn', value: 'linkedin.com/in/arnavvasishtsharma', href: CONTACT.linkedin, Icon: Linkedin },
  { label: 'GitHub', value: 'github.com/ArnavVasishtSharma', href: CONTACT.github, Icon: Github },
  { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}`, Icon: Mail },
]

function ContactContent({ progress }) {
  const titleP = mapRange(progress, 0.4, 0.8)
  const underlineP = mapRange(progress, 0.6, 0.95)

  return (
    <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-xl">
      <h1
        className="font-display 2xl:text-8xl text-6xl md:text-7xl font-semibold italic text-center tracking-tight leading-[110%]"
        style={{
          opacity: titleP,
          transform: `translateY(${(1 - titleP) * 24}px)`,
        }}
      >
        Get in touch
      </h1>
      <div
        className="h-[3px] mt-6"
        style={{
          width: '160px',
          background: 'var(--hero-accent)',
          opacity: titleP,
          transform: `scaleX(${underlineP})`,
          transformOrigin: 'center',
        }}
      />
      <p
        className="mt-6 text-center text-[15px] leading-[1.7] text-white/65 max-w-md"
        style={{
          opacity: titleP,
          transform: `translateY(${(1 - titleP) * 16}px)`,
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        Open to SDE and applied ML roles, research collaborations, and interesting systems problems.
      </p>

      <div className="mt-10 w-full flex flex-col gap-3">
        {CONTACT_LINKS.map(({ label, value, href, Icon }, k) => {
          const p = mapRange(progress, 0.55 + k * 0.1, 0.85 + k * 0.05)
          return (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 no-underline text-white transition-colors hover:border-white/40 hover:bg-white/10"
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 24}px)`,
              }}
            >
              <Icon size={22} />
              <div className="flex flex-col min-w-0">
                <span className="font-display text-[17px] font-semibold">{label}</span>
                <span className="font-mono text-[12px] text-white/55 truncate">{value}</span>
              </div>
              <ArrowUpRight
                size={18}
                className="ml-auto text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )
        })}
      </div>
    </div>
  )
}

const CARDS = [
  {
    className: 'text-white bg-slate-950',
    rounded: false,
    isTitleCard: true,
  },
  {
    className: 'bg-gray-300 text-black',
    rounded: true,
    isTiltCard: true,
  },
  {
    className: 'text-white bg-slate-950',
    rounded: true,
    isContactCard: true,
  },
]

export default function Projects() {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const [scrolledPx, setScrolledPx] = useState(0)
  const [vh, setVh] = useState(typeof window !== 'undefined' ? window.innerHeight : 800)
  const [entranceProgress, setEntranceProgress] = useState(0)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return
    let rafId = null

    const update = () => {
      const rect = outer.getBoundingClientRect()
      const viewportH = window.innerHeight
      setVh(viewportH)
      const pinDistance = outer.offsetHeight - viewportH

      if (rect.top > 0) {
        inner.style.position = 'relative'
        inner.style.top = ''
      } else if (rect.bottom <= viewportH) {
        inner.style.position = 'absolute'
        inner.style.top = `${Math.max(pinDistance, 0)}px`
      } else {
        inner.style.position = 'fixed'
        inner.style.top = '0'
      }
      inner.style.left = '0'
      inner.style.width = '100%'

      const scrolled = Math.max(-rect.top, 0)
      setScrolledPx(scrolled)

      const entranceScrollRange = viewportH * 1
      const p = mapRange(scrolled, 0, entranceScrollRange)
      setEntranceProgress(p)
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

  // One extra viewport of runway so the contact card finishes sliding in
  // while the section is still pinned.
  const totalHeight = (CARDS.length + 1) * vh
  const titleLift = (1 - entranceProgress) * 24
  const underlineP = mapRange(entranceProgress, 0.6, 1)

  return (
    <section id="projects" ref={outerRef} className="relative z-10" style={{ height: `${totalHeight}px` }}>
      <div ref={innerRef} className="relative w-full overflow-hidden" style={{ height: '100vh', zIndex: 15 }}>
        {CARDS.map((card, i) => {
          const cardProgress = clamp01((scrolledPx - i * vh) / vh)
          const translateY = i === 0 ? 0 : (1 - cardProgress) * 100

          return (
            <div
              key={i}
              className={`absolute inset-0 grid place-content-center ${card.className} ${
                card.rounded ? 'rounded-t-[3rem]' : ''
              }`}
              style={{
                transform: `translateY(${translateY}%)`,
                zIndex: i + 1,
              }}
            >
              <div className={DOT_GRID}></div>
              {card.isTitleCard ? (
                <div className="flex flex-col items-center">
                  <h1
                    className="font-display 2xl:text-8xl text-7xl px-8 font-semibold italic text-center tracking-tight leading-[110%]"
                    style={{
                      opacity: entranceProgress,
                      transform: `translateY(${titleLift}px)`,
                    }}
                  >
                    Projects
                  </h1>
                  <div
                    className="h-[3px] mt-6"
                    style={{
                      width: '160px',
                      background: 'var(--hero-accent)',
                      opacity: entranceProgress,
                      transform: `translateY(${titleLift}px) scaleX(${underlineP})`,
                      transformOrigin: 'center',
                    }}
                  />
                </div>
              ) : card.isTiltCard ? (
                <div className="absolute inset-0">
                  <TiltPreview progress={cardProgress} />
                </div>
              ) : card.isContactCard ? (
                <ContactContent progress={cardProgress} />
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}
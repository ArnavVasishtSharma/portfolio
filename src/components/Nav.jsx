import { useEffect, useRef, useState } from 'react'
import { EMAIL } from '../content'

const ITEMS = [['Work', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact']]

export default function Nav({ lenis }) {
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const btn = useRef(null)

  useEffect(() => {
    const f = () => setPast(window.scrollY > window.innerHeight * 0.6)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    const l = lenis.current
    if (open) l?.stop(); else l?.start()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current.focus() } }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open, lenis])
  const go = (e, id) => {
    e.preventDefault(); setOpen(false)
    lenis.current?.start()
    const el = document.querySelector(id)
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.2 }); else el.scrollIntoView()
  }

  return (
    <>
      <header className="nav">
        <a href="#top" onClick={(e) => go(e, '#top')} className={past || open ? 'show' : ''} tabIndex={past ? 0 : -1}>Arnav</a>
        <button ref={btn} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">{open ? 'Close' : 'Menu'}</button>
      </header>
      <nav id="menu" className={`menu ${open ? 'open' : ''}`} inert={open ? undefined : ''} aria-label="Main">
        {ITEMS.map(([t, h], i) => <a key={h} href={h} onClick={(e) => go(e, h)} style={{ '--i': i }}><span>{t}</span></a>)}
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </nav>
    </>
  )
}

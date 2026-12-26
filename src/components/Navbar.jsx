import { useState } from 'react'
import { Terminal, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../constants/navigation'

function scrollTo(id, callback) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  callback?.()
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-7 py-[18px] bg-[rgba(11,15,20,0.82)] backdrop-blur-[10px] border-b border-panel-border">
      {/* Brand */}
      <div className="flex items-center gap-2 text-sm tracking-[0.02em] font-mono">
        <Terminal size={15} color="var(--cyan)" />
        <span>arnav</span>
        <span className="text-muted">.sys</span>
      </div>

      {/* Desktop links */}
      <div className="hidden sm:flex gap-[26px]">
        {NAV_LINKS.map((l) => (
          <button
            key={l.id}
            onClick={() => scrollTo(l.id)}
            className="bg-transparent border-none cursor-pointer text-muted text-[13px] font-mono py-1 transition-colors duration-200 hover:text-cyan"
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="sm:hidden text-muted hover:text-cyan transition-colors"
        onClick={() => setMobileOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-panel border-b border-panel-border flex flex-col sm:hidden z-50">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id, () => setMobileOpen(false))}
              className="text-left px-7 py-4 font-mono text-[13px] text-muted hover:text-cyan hover:bg-[rgba(94,234,212,0.04)] transition-colors border-none bg-transparent cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

import ParticleField from './components/ui/ParticleField'
import Footer from './components/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import { ThemeProvider } from './hooks/useTheme'
import { useEffect, useState } from 'react'
import ErrorBoundary from './components/ui/ErrorBoundary'

export default function App() {
  // debug mounting flag removed
  return (
    <ThemeProvider>
      <div className="relative min-h-screen w-full overflow-x-hidden font-sans transition-colors duration-300" style={{ color: 'var(--text)' }}>
        {/* React mounted badge removed */}
        <ParticleField />
        <div className="grid-bg" />
        {/* Navbar removed per request */}
        <main>
          <ErrorBoundary name="Hero"><Hero /></ErrorBoundary>
          <ErrorBoundary name="About"><About /></ErrorBoundary>
          <ErrorBoundary name="Experience"><Experience /></ErrorBoundary>
          <ErrorBoundary name="Projects"><Projects /></ErrorBoundary>
          <ErrorBoundary name="Skills"><Skills /></ErrorBoundary>
          <ErrorBoundary name="Contact"><Contact /></ErrorBoundary>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

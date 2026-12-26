import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Cloud from './components/Cloud'
import Hero from './components/Hero'
import Lines from './components/Lines'
import Links from './components/Links'
import Nav from './components/Nav'
import Work from './components/Work'
import Wordmark from './components/Wordmark'
import { EMAIL, EXPERIENCE, TOOLS } from './content'
import { reduced } from './lib/motion'

export default function App() {
  const lenis = useRef(null)

  useEffect(() => {
    if (reduced()) return undefined
    const l = new Lenis({ lerp: 0.11 })
    lenis.current = l
    let raf = requestAnimationFrame(function loop(t) { l.raf(t); raf = requestAnimationFrame(loop) })
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null }
  }, [])

  return (
    <>
      <Nav lenis={lenis} />
      <main>
        <Hero />
        <Cloud />

        <section id="about" className="about">
          <Lines className="big" lines={['I build AI systems', 'and turn data', 'into decisions.']} />
          <div className="body">
            <p>I’m a final-year B.Tech CSE (AI/ML) student at SRMIST. I work across the whole path: exploring raw data, training models, and shipping the APIs and dashboards around them.</p>
            <p>I’ve done this in industry at Samsung PRISM, in computer vision research, and at HCLTech, in voice AI for education. I’m open to full-time roles in AI engineering, GenAI and data analytics.</p>
          </div>
          <img src={`${import.meta.env.BASE_URL}arnav.jpg`} alt="Arnav working at his laptop" width="1000" height="1182" loading="lazy" />
        </section>

        <Work />

        <section id="experience" className="experience">
          <Lines className="big" lines={['Where I’ve', 'worked']} />
          <ol>
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                <h3>{e.org}</h3>
                <div><p className="role">{e.role}</p><p className="when">{e.when}</p></div>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
          <h2 className="tools-title">Tools I work with</h2>
          <div className="tools">
            {TOOLS.map(([g, items]) => <div key={g}><h3>{g}</h3><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></div>)}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <Lines className="big" lines={['You bring the AI idea.', 'I’ll ship the product.']} />
        <div className="row">
          <div>
            <a className="pill" href={`mailto:${EMAIL}`}>Email me</a>
            <p className="address">{EMAIL}</p>
          </div>
          <span className="links"><Links /></span>
        </div>
        <Wordmark />
      </footer>
    </>
  )
}

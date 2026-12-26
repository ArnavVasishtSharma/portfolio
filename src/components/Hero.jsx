import { useEffect, useRef, useState } from 'react'
import { EMAIL } from '../content'
import { liquid } from '../lib/liquid'
import { reduced } from '../lib/motion'
import Links from './Links'
import Wordmark from './Wordmark'

export default function Hero() {
  const hero = useRef(null), canvas = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    const stop = reduced() ? () => {} : liquid(canvas.current, hero.current, hero.current.querySelector('.wordmark'))
    return () => { cancelAnimationFrame(id); stop() }
  }, [])
  return (
    <section id="top" ref={hero} className={`hero ${ready ? 'ready' : ''}`}>
      <h1><Wordmark label="Arnav Vasisht Sharma" /></h1>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="intro">
        <p>AI engineer.<br />From raw data to working systems.</p>
        <a className="pill" href={`mailto:${EMAIL}`}>Email me</a>
      </div>
      <div className="foot">
        <span>Arnav Vasisht Sharma</span>
        <span className="links"><Links /></span>
      </div>
    </section>
  )
}

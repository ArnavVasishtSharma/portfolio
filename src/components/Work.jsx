import { useRef } from 'react'
import * as ART from '../lib/art'
import { MORE, PROJECTS } from '../content'
import { useCanvas, useSeen } from '../lib/motion'
import Lines from './Lines'

function Project({ p, i }) {
  const cv = useCanvas(ART[p.art])
  const [ref, seen] = useSeen('0px 0px -8% 0px')
  const tag = useRef(null)
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    tag.current.style.transform = `translate(${e.clientX - b.left}px, ${e.clientY - b.top}px) translate(-50%, -50%)`
  }
  return (
    <article ref={ref} className={`project p${i} ${seen ? 'seen' : ''}`}>
      <a href={p.href} target="_blank" rel="noreferrer">
        <h3>{p.name}</h3>
        <p className="line">{p.line}</p>
        <div className="art" onPointerMove={move}>
          <canvas ref={cv} aria-hidden="true" />
          <span className="tag" ref={tag} aria-hidden="true">View code</span>
        </div>
      </a>
      <p className="text">{p.text}</p>
      <p className="stack">{p.stack}</p>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="works-title">Work</div>
      <Lines className="works-lead" lines={['Models are the easy part.', 'I like what comes after.']} />
      <div className="grid">{PROJECTS.map((p, i) => <Project key={p.name} p={p} i={i} />)}</div>
      <h2 className="more-title">More projects</h2>
      <ul className="more">
        {MORE.map((m) => {
          const Row = m.href ? 'a' : 'div'
          return (
            <li key={m.name}>
              <Row {...(m.href && { href: m.href, target: '_blank', rel: 'noreferrer' })}>
                <strong>{m.name}</strong><span>{m.text}</span><em>{m.stack}</em>
              </Row>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

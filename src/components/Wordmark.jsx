import { BOX, LETTERS } from '../lib/wordmark'

export default function Wordmark({ className = '', label }) {
  return (
    <svg className={`wordmark ${className}`} viewBox={BOX.join(' ')} fill="currentColor" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {LETTERS.map((d, i) => <path key={i} d={d} style={{ '--i': i }} />)}
    </svg>
  )
}

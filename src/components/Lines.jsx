import { useSeen } from '../lib/motion'

// A heading whose lines slide up from behind a mask when it comes into view.
export default function Lines({ as: Tag = 'h2', lines, className = '' }) {
  const [ref, seen] = useSeen()
  return (
    <Tag ref={ref} className={`lines ${seen ? 'seen' : ''} ${className}`}>
      {lines.map((l, i) => <span className="mask" key={l}><span style={{ '--i': i }}>{l}{' '}</span></span>)}
    </Tag>
  )
}

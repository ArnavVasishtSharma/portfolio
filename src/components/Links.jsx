import { LINKS } from '../content'

export default function Links() {
  return LINKS.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)
}

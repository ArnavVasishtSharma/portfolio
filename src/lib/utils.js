import { PROJECTS } from '../data/content'

const CARD_COLORS = [
  'rgba(94,234,212,0.8)',
  'rgba(242,169,59,0.8)',
  'rgba(94,234,212,0.8)',
  'rgba(220,38,38,0.8)',
]

export const cardData = PROJECTS.slice(0, 4).map((project, i) => ({
  id: i + 1,
  title: project.name,
  description: project.desc,
  color: CARD_COLORS[i % CARD_COLORS.length],
  href: project.href || null,
}))
import { track } from '../analytics'
import Headphones from './Headphones'
import Shot from './Shot'

export function Figures({ items }) {
  return (
    <dl className="figs">
      {items.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

export function Notes({ items }) {
  return (
    <dl className="notes">
      {items.map(([value, label]) => <div className="note" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

export function LiveLink({ project, className = 'go' }) {
  if (!project.url) return null
  return (
    <a className={className} href={project.url} target="_blank" rel="noopener" onClick={() => track('project_visit', { project: project.id })}>
      {project.urlLabel}
    </a>
  )
}

// The picture that sticks out of the next folder: a screenshot, a drawing or paper notes.
export function Picture({ project, eager }) {
  if (project.art) return <div className="sheet art"><Headphones /></div>
  if (project.image) return <Shot name={project.image} alt={project.alt} eager={eager} />
  return <Notes items={project.figures} />
}

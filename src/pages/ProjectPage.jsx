import { Link, Navigate, useParams } from 'react-router-dom'
import { projects, findProject, redirects } from '../data'
import Folder from '../components/Folder'
import Layout from '../components/Layout'
import Shot from '../components/Shot'
import { Sites } from '../components/Lists'
import { Figures, LiveLink, Notes, Picture } from '../components/ProjectParts'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { id } = useParams()
  const project = findProject(id)
  const moved = redirects[`project/${id}`]
  if (!project) return moved ? <Navigate to={`/${moved}/`} replace /> : <NotFound />

  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <Layout contactColor={next.color === '#1d3fd0' ? '#17131c' : undefined}>
      <Folder tab={project.name} color={project.color} ink={project.ink} className="cover">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/work/">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span>
        </nav>
        <div className="lead">
          <h1><span className="sr">{project.name}: </span>{project.title}</h1>
          <div className="txt">
            <p>{project.lead}</p>
            {project.image && project.figures && <Figures items={project.figures} />}
            <LiveLink project={project} className="btn line" />
          </div>
        </div>
        {project.image || project.art ? <Picture project={project} eager /> : <Notes items={project.figures} />}
      </Folder>

      <Folder tab="Case study" slot={1} color="#eceaf2" ink="#17131c">
        <div className="story">
          <aside>
            <dl className="facts">
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>When</dt><dd>{project.year}</dd></div>
              <div><dt>Built with</dt><dd>{project.stack.join(', ')}</dd></div>
            </dl>
            {project.phone && <Shot phone name={project.phone} alt={project.phoneAlt} className="phone" sizes="260px" />}
          </aside>
          <article>
            {project.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.text && <p>{section.text}</p>}
                {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
            {project.sites && <section><h2>The websites</h2><Sites items={project.sites} /></section>}
            {project.second && <Shot name={project.second} alt={project.secondAlt} className="shot" />}
          </article>
        </div>
      </Folder>

      <Folder tab="Next project" slot={2} color={next.color} ink={next.ink} className="next">
        <p className="meta">{next.name}</p>
        <h2><Link to={`/project/${next.id}/`}>{next.title}</Link></h2>
        <Link className="go" to="/work/">See all projects</Link>
      </Folder>
    </Layout>
  )
}

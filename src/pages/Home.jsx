import { Link } from 'react-router-dom'
import { projects, findProject, site } from '../data'
import { trackContact } from '../analytics'
import Folder from '../components/Folder'
import Layout from '../components/Layout'
import Shot from '../components/Shot'
import { Skills, Sites } from '../components/Lists'
import { Figures, LiveLink, Picture } from '../components/ProjectParts'

const pile = ['aster', 'exactpdfedit', 'paradice-cafe', 'draglab', 'solenne', 'tawreedy', 'jamr']
const studio = projects.filter((project) => project.group === 'studio')

function ProjectFolder({ id, slot, flip, first }) {
  const project = findProject(id)
  return (
    <Folder id={first ? 'work' : project.id} tab={project.name} slot={slot} color={project.color} ink={project.ink}>
      <div className={flip ? 'two flip' : 'two'}>
        <div className="txt">
          <p className="meta">{project.meta}</p>
          <h2><span className="sr">{project.name}: </span>{project.title}</h2>
          <p>{project.lead}</p>
          {project.image && project.figures && <Figures items={project.figures} />}
          <div className="links">
            <Link className="go" to={`/project/${project.id}/`}>Read the case study<span className="sr"> about {project.name}</span></Link>
            <LiveLink project={project} />
          </div>
        </div>
        <Picture project={project} />
      </div>
    </Folder>
  )
}

export default function Home() {
  const vehicles = findProject('infinity-chassis-units')
  return (
    <Layout>
      <section className="hero">
        <h1>I build products and find their customers.</h1>
        <div className="side">
          <p>I’m Mohammed Alazaar, a full-stack developer and growth marketer in Ankara, working remotely. Sixteen projects are filed below.</p>
          <div className="links">
            <a className="btn" href="#work">See the work</a>
            <a className="btn line" href={`mailto:${site.email}`} onClick={() => trackContact('email', 'hero')}>Email me</a>
          </div>
        </div>
        <div className="heap" aria-hidden="true">
          {pile.map((name, i) => <Shot key={name} name={name} className={`pile p${i + 1}`} sizes="(min-width: 900px) 33vw, 58vw" eager />)}
        </div>
      </section>

      <ProjectFolder id="draglab" slot={0} first />
      <ProjectFolder id="exactpdfedit" slot={1} flip />
      <ProjectFolder id="snowlex" slot={2} />
      <ProjectFolder id="tawreedy" slot={3} flip />

      <Folder id="studio" tab="TechParadice, my studio" slot={0} color="#4a1942" ink="#ffffff">
        <div className="lead">
          <h2>Four concept businesses, built to really work</h2>
          <p>The businesses are invented, but the systems are real. Each site has its own database and staff dashboard. More at <a href={site.studio} target="_blank" rel="noopener">techparadice.com</a>.</p>
        </div>
        <div className="four">
          {studio.map((project) => (
            <Link className="mini" key={project.id} to={`/project/${project.id}/`}>
              <h3>{project.name}</h3>
              <p>{project.short}</p>
              <Shot name={project.image} alt={project.alt} sizes="(min-width: 900px) 22vw, 45vw" />
            </Link>
          ))}
        </div>
      </Folder>

      <Folder id="vehicles" tab={vehicles.name} slot={1} color={vehicles.color} ink={vehicles.ink}>
        <div className="lead">
          <h2>{vehicles.title}</h2>
          <div className="txt">
            <p className="meta">{vehicles.meta}</p>
            <p>{vehicles.lead}</p>
          </div>
        </div>
        <div className="two">
          <div className="txt">
            <Sites items={vehicles.sites} />
            <Link className="go" to={`/project/${vehicles.id}/`}>Read the case study<span className="sr"> about {vehicles.name}</span></Link>
          </div>
          <Picture project={vehicles} />
        </div>
      </Folder>

      <ProjectFolder id="techparadise" slot={2} flip />

      <Folder id="skills" tab="Skills" slot={3} color="#ffffff" ink="#17131c">
        <div className="skills">
          <div>
            <h2>What I can take on</h2>
            <p>I have a software engineering degree from Üsküdar University. I work in Arabic, Turkish, English and German.</p>
            <Link className="go" to="/about/">More about me</Link>
          </div>
          <Skills />
        </div>
      </Folder>
    </Layout>
  )
}

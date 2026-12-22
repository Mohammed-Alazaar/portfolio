import { Link } from 'react-router-dom'
import { projects } from '../data'
import Folder from '../components/Folder'
import Layout from '../components/Layout'

export default function Work() {
  return (
    <Layout>
      <section className="intro">
        <h1>Every project, one drawer</h1>
        <p>B2B platforms, products of my own, concept sites from my studio, and marketing for a legal AI startup. Open any folder for the full story.</p>
      </section>
      {projects.map((project, i) => (
        <Folder key={project.id} tab={project.name} slot={i % 4} color={project.color} ink={project.ink} className="strip">
          <h2><Link to={`/project/${project.id}/`}><span className="sr">{project.name}: </span>{project.title}</Link></h2>
          <p>{project.meta}</p>
        </Folder>
      ))}
    </Layout>
  )
}

import { Link } from 'react-router-dom'
import { experience, site } from '../data'
import Folder from '../components/Folder'
import Layout from '../components/Layout'
import { Skills } from '../components/Lists'

export default function About() {
  return (
    <Layout>
      <section className="intro">
        <h1>Mohammed&nbsp;Alazaar, developer and marketer</h1>
        <p>I studied software engineering at Üsküdar University. Today I do two jobs that usually sit in different teams: I write the code, set up the tracking, and run the search, ads and email that bring people in.</p>
        <p>I live in Ankara and work remotely with teams in Germany and Finland. I run my own studio, <a href={site.studio} target="_blank" rel="noopener">TechParadice</a>, and I’m open to software and growth roles across Europe.</p>
      </section>
      <Folder tab="Experience" color="#b9e2f7" ink="#17131c">
        <h2>Where I work</h2>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={job.company}>
              <p className="meta">{job.period}</p>
              <div>
                <h3>{job.to ? <Link to={job.to}>{job.company}</Link> : <a href={job.href} target="_blank" rel="noopener">{job.company}</a>}</h3>
                <p><b>{job.role}</b>, {job.place}</p>
                <p>{job.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Folder>
      <Folder tab="Skills" slot={1} color="#ffd02e" ink="#17131c">
        <div className="skills">
          <div>
            <h2>What I can take on</h2>
            <p>Hire me for the build, the growth, or both.</p>
          </div>
          <Skills />
        </div>
      </Folder>
      <Folder tab="Education and languages" slot={2} color="#ffffff" ink="#17131c">
        <div className="skills">
          <div>
            <h2>Education</h2>
            <p>Software engineering, Üsküdar University. My graduation project was <Link to="/project/techparadise/">TechParadise</Link>, a 3D online store.</p>
          </div>
          <div>
            <h3>Languages</h3>
            <ul>{['Arabic', 'Turkish', 'English', 'German'].map((language) => <li key={language}>{language}</li>)}</ul>
          </div>
        </div>
      </Folder>
    </Layout>
  )
}

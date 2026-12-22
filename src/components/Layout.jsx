import { Link, NavLink } from 'react-router-dom'
import { site } from '../data'
import { trackContact } from '../analytics'
import Folder from './Folder'

export default function Layout({ children, contactColor = '#1d3fd0' }) {
  return (
    <div className="page">
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Link className="name" to="/">Mohammed Alazaar</Link>
        <nav aria-label="Main">
          <NavLink to="/work/">Work</NavLink>
          <NavLink to="/about/">About</NavLink>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main">{children}</main>
      <Folder id="contact" tab="Contact" color={contactColor} ink="#ffffff" className="end">
        <h2>There is room for your project.</h2>
        <p>I’m open to new roles and projects. A few lines about the product and what’s missing is enough to start.</p>
        <div className="links">
          <a className="btn inv" href={`mailto:${site.email}`} onClick={() => trackContact('email', 'footer')}>{site.email}</a>
          <a className="btn line" href={site.linkedin} target="_blank" rel="me noopener" onClick={() => trackContact('linkedin', 'footer')}>LinkedIn</a>
          <a className="btn line" href={site.github} target="_blank" rel="me noopener" onClick={() => trackContact('github', 'footer')}>GitHub</a>
        </div>
        <footer>
          <span>© 2026 Mohammed Alazaar</span>
          <nav aria-label="Footer">
            <Link to="/">Home</Link>
            <Link to="/work/">Work</Link>
            <Link to="/about/">About</Link>
          </nav>
        </footer>
      </Folder>
    </div>
  )
}

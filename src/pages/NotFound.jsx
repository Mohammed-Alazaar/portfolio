import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout>
      <section className="intro">
        <h1>This folder is empty</h1>
        <p>The page you asked for isn’t here. It may have moved.</p>
        <div className="links">
          <Link className="btn" to="/work/">See all projects</Link>
          <Link className="btn line" to="/">Go to the home page</Link>
        </div>
      </section>
    </Layout>
  )
}

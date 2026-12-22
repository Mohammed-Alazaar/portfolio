import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export const render = (path) => renderToString(
  <StrictMode>
    <StaticRouter basename="/portfolio/" location={`/portfolio${path}`}><App /></StaticRouter>
  </StrictMode>,
)
export { getMeta, publicPaths } from './seo.js'
export { redirects, projects, site } from './data.js'

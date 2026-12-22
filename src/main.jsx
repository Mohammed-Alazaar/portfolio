import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './site.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename="/portfolio/"><App /></BrowserRouter>
  </StrictMode>
)

// Built pages arrive with their HTML already in place. The admin page and the
// dev server start empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

import { Suspense, lazy, useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { trackPageView } from './analytics'
import { usePageMeta } from './components/usePageMeta'
import About from './pages/About'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectPage from './pages/ProjectPage'
import Work from './pages/Work'

const Admin = lazy(() => import('./pages/Admin'))

// The Google tag in index.html counts the first page view. This counts the
// pages a visitor opens after it, and starts each new page at the top. Going
// back keeps the browser's own scroll position.
function RouteChange() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const previous = useRef(pathname)
  usePageMeta()
  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    if (navigation !== 'POP') window.scrollTo(0, 0)
    trackPageView(pathname)
  }, [pathname, navigation])
  return null
}

export default function App() {
  return (
    <>
      <RouteChange />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/project/:id" element={<ProjectPage />} />
        <Route path="/experience/snowlex" element={<Navigate to="/project/snowlex/" replace />} />
        <Route path="/experience/draglab" element={<Navigate to="/project/draglab/" replace />} />
        <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

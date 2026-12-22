import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMeta } from '../seo'

const set = (selector, attribute, value) => document.querySelector(selector)?.setAttribute(attribute, value)

// The built pages already carry their own metadata. This keeps it right when
// the visitor moves to another page without a full page load.
export function usePageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname.startsWith('/admin')) return
    const meta = getMeta(pathname)
    document.title = meta.title
    set('link[rel="canonical"]', 'href', meta.url)
    set('meta[name="robots"]', 'content', meta.noindex ? 'noindex' : 'index, follow, max-image-preview:large')
    set('meta[name="description"]', 'content', meta.description)
    for (const key of ['title', 'description', 'url', 'image', 'type']) set(`meta[property="og:${key}"]`, 'content', meta[key])
    for (const key of ['title', 'description', 'image']) set(`meta[name="twitter:${key}"]`, 'content', meta[key])
    const schema = document.getElementById('schema')
    if (schema) schema.textContent = meta.schema ? JSON.stringify(meta.schema) : ''
  }, [pathname])
}

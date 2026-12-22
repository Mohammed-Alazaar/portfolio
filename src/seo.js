// Search metadata for every public page. Used at build time to write the <head>
// of each static page, and in the browser when a visitor moves between pages.
import { projects, findProject, site } from './data.js'

const abs = (path) => `${site.url}${path}`
const personId = abs('/#person')
const websiteId = abs('/#website')

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: abs('/'),
  image: abs('/og/home.jpg'),
  jobTitle: 'Full-stack developer and growth marketer',
  description: 'Full-stack developer and growth marketer in Ankara, Türkiye. Builds web platforms and runs the SEO, ads and email that bring them customers.',
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Ankara', addressCountry: 'TR' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Üsküdar University' },
  knowsLanguage: ['ar', 'tr', 'en', 'de'],
  knowsAbout: ['Full-stack web development', 'Node.js', 'React', 'Next.js', 'MongoDB', 'Technical SEO', 'Go-to-market strategy', 'Google Ads', 'HubSpot CRM', 'Email marketing'],
  worksFor: [
    { '@type': 'Organization', name: 'DragLab', url: 'https://www.drag-lab.de/en' },
    { '@type': 'Organization', name: 'snowLEX' },
    { '@type': 'Organization', name: 'TechParadice', url: site.studio },
  ],
  sameAs: [site.linkedin, site.github],
}

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: abs('/'),
  name: `${site.name}, portfolio`,
  inLanguage: 'en',
  publisher: { '@id': personId },
}

const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path),
  })),
})

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

const pages = {
  '/': {
    title: 'Mohammed Alazaar | Full-Stack Developer and Growth Marketer',
    description: 'Mohammed Alazaar is a full-stack developer and growth marketer in Ankara. See 16 projects, from a B2B platform in five languages to a free PDF editor.',
    image: 'home',
    schema: graph(website, person, {
      '@type': 'ProfilePage', '@id': abs('/#page'), url: abs('/'), name: site.name,
      isPartOf: { '@id': websiteId }, mainEntity: { '@id': personId }, inLanguage: 'en',
    }),
  },
  '/work/': {
    title: 'Work: Web Development and Marketing Projects | Mohammed Alazaar',
    description: 'Case studies by Mohammed Alazaar: B2B platforms, a PDF editor, a marketplace, booking and ordering systems, and go-to-market work for a legal AI startup.',
    image: 'home',
    schema: graph(person, crumbs(['Work', '/work/']), {
      '@type': 'CollectionPage', url: abs('/work/'), name: 'Work', isPartOf: { '@id': websiteId }, author: { '@id': personId },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(`/project/${p.id}/`) })),
      },
    }),
  },
  '/about/': {
    title: 'About Mohammed Alazaar | Developer and Marketer in Ankara',
    description: 'Software engineer by degree, marketer by practice. Experience, skills and languages of Mohammed Alazaar, who works remotely from Ankara, Türkiye.',
    image: 'home',
    schema: graph(person, crumbs(['About', '/about/']), {
      '@type': 'AboutPage', url: abs('/about/'), name: `About ${site.name}`, isPartOf: { '@id': websiteId }, mainEntity: { '@id': personId },
    }),
  },
}

function projectPage(project) {
  const path = `/project/${project.id}/`
  return {
    title: project.seoTitle,
    description: project.description,
    image: project.id,
    type: 'article',
    schema: graph(person, crumbs(['Work', '/work/'], [project.name, path]), {
      '@type': 'WebPage', '@id': abs(path), url: abs(path), name: project.seoTitle, description: project.description,
      isPartOf: { '@id': websiteId }, author: { '@id': personId }, inLanguage: 'en',
      primaryImageOfPage: abs(`/og/${project.id}.jpg`),
      mainEntity: {
        '@type': project.app ? 'WebApplication' : 'CreativeWork',
        name: project.name,
        description: project.lead,
        ...(project.url && { url: project.url }),
        ...(project.app && { applicationCategory: 'BusinessApplication', operatingSystem: 'Any' }),
        creator: { '@id': personId },
        keywords: project.stack.join(', '),
      },
    }),
  }
}

export const publicPaths = [...Object.keys(pages), ...projects.map((p) => `/project/${p.id}/`)]

export function getMeta(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  const project = findProject(path.match(/^\/project\/([^/]+)\/$/)?.[1])
  const page = pages[path] || (project && projectPage(project))
  if (!page) {
    return { title: `Page not found | ${site.name}`, description: 'This page does not exist.', url: abs('/'), image: abs('/og/home.jpg'), type: 'website', noindex: true }
  }
  return { type: 'website', ...page, url: abs(path), image: abs(`/og/${page.image}.jpg`) }
}

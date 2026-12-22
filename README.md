# Mohammed Alazaar — Portfolio

**Full-stack developer and growth marketer**

I build products and find their customers.

**🔗 Live site: [mohammed-alazaar.github.io/portfolio](https://mohammed-alazaar.github.io/portfolio/)**

[LinkedIn](https://www.linkedin.com/in/mohammed-alazaar/) · [GitHub](https://github.com/Mohammed-Alazaar) · [mhmdalazr@gmail.com](mailto:mhmdalazr@gmail.com)

---

## What's inside

- **Home**: every project filed as a coloured folder
- **/work/**: the full list
- **/project/<id>/**: a case study for each project
- **/about/**: experience, skills, education and languages

## Editing the site

- All text lives in `src/data.js`. Add a project there and it gets a page, a place in `/work/`, search metadata and a sitemap entry. Home page folders are placed by hand in `src/pages/Home.jsx`.
- Page titles, descriptions and structured data are built in `src/seo.js`.
- Screenshots are in `public/img` as WebP in three widths (480, 800 and 1440; phones 320 and 640). Sharing images are in `public/og` (1200x630).
- When the content changes, update `lastmod` in `scripts/generate-static-pages.mjs`.

## Search

`npm run build` writes complete HTML for every page, so crawlers and link previews do not need JavaScript. Each page has its own title, description, canonical link, Open Graph image and JSON-LD. Addresses from the previous site redirect to the pages that replaced them.

## Going back to the previous design

The previous site is saved on the `old-design` branch. To restore it, replace the contents of `main` with that branch and push:

```bash
git checkout main
git rm -rq . && git checkout old-design -- .
git commit -m "Restore the previous design"
git push
```

## Stack

React 18, Vite, React Router and GitHub Pages, deployed by GitHub Actions on every push to `main`.

```bash
npm install
npm run dev     # local dev server
npm run build   # production build
```

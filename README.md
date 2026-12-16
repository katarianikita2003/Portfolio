# nikita-saini.netlify.app

Personal site of **Nikita Saini**, Software & AI Engineer. Live at **[nikita-saini.netlify.app](https://nikita-saini.netlify.app)**.

## Stack
- **React 18 + TypeScript** on **Vite 5**
- **Tailwind CSS 3** with a small token layer (`ink` / `violet` palette, Geist + Geist Mono)
- **Framer Motion** for viewport reveals (honours `prefers-reduced-motion`)
- **Lucide** icons
- Deployed on **Netlify** (`netlify.toml` sets SPA fallback, long-cache headers for hashed assets and basic security headers)

## Highlights
- Content-driven: every word on the page comes from `src/data/portfolio.json`, typed by `src/types/portfolio.ts`
- `⌘K` / `Ctrl+K` command menu to jump to sections and open project links
- Scroll-spy navigation, skip link, visible focus rings and semantic landmarks
- SEO: canonical URL, Open Graph / Twitter cards, `Person` JSON-LD, `robots.txt` and `sitemap.xml`
- Generated cover art for projects without a screenshot; images lazy-load

## Structure
```
src/
├── App.tsx                 # page composition
├── components/             # Navbar, Hero, About, Experience, Projects, Education, Footer, CommandPalette, ui
├── data/portfolio.json     # all content
├── types/portfolio.ts      # content schema
└── index.css               # tokens and component classes
```

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Editing content
Edit `src/data/portfolio.json` only.
- Projects with `"featured": true` render as large case-study cards; the rest go to the grid.
- `links.live` / `links.code` are optional; a project with neither shows "Private repository".
- Leave `image` empty to use the generated cover.

# Naimish Sharma · Portfolio (chat style)

**Live:** https://naimish3199.github.io

A personal portfolio you browse like an AI assistant's chat history. Each section (About, Projects, Publications, Experience, Skills, Education, Contact) is a chat in the sidebar. Visitors can also type a question into the ask box, and it's matched by keywords to the right section.

Built with **React 18 + TypeScript + Vite** and plain CSS. There's no router or UI library, so the build is small (about 54 KB of JS and 3 KB of CSS, gzipped).

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

| Command           | What it does |
|-------------------|--------------|
| `npm run dev`     | Dev server with hot reload |
| `npm run build`   | Type-check, then build static files into `dist/` |
| `npm run preview` | Serve the built `dist/` on http://localhost:3000 |

## Directory structure

```
naimish3199.github.io/
├── .github/workflows/
│   └── deploy.yml             # Builds and deploys to GitHub Pages on push
├── index.html                 # HTML shell: title, meta tags, font, theme pre-load
├── public/
│   ├── naimish.png            # Profile photo (avatar + favicon)
│   ├── resume.pdf             # ← add your resume here (not included yet)
│   ├── robots.txt             # Lets search engines crawl the site
│   └── sitemap.xml            # Page list for search engines
├── src/
│   ├── main.tsx               # React entry point
│   ├── App.tsx                # Layout: sidebar, header, thread, ask box; handles typed questions
│   ├── styles.css             # All styles (light/dark via CSS light-dark())
│   ├── data/
│   │   └── profile.ts         # ★ ALL CONTENT: profile, projects, papers, jobs, skills, education
│   ├── sections/
│   │   ├── meta.ts            # Section titles, opening questions, short answers, keyword matching
│   │   └── Bodies.tsx         # The answer shown for each section
│   ├── components/
│   │   ├── Sidebar.tsx        # Left panel: shortcuts, "Sections" list, profile footer
│   │   ├── Hello.tsx          # "New chat" welcome screen with suggestion chips
│   │   ├── Composer.tsx       # Ask box + status line (open to roles, resume, location)
│   │   ├── Chat.tsx           # Shared pieces: answer block, tool-activity row, tags, copy button
│   │   └── Icons.tsx          # Inline SVG icons
│   └── lib/
│       └── router.ts          # Tiny hash router (#about, #projects, …)
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Editing content

- **Text, projects, papers, jobs, skills:** edit `src/data/profile.ts`. The layout updates automatically.
- **Section titles, opening questions, ask-box matching:** edit `src/sections/meta.ts`. Each section has a `match` regex. A typed question goes to the first section whose regex matches.
- **Resume:** save your PDF as `public/resume.pdf`. The resume links in the status line, Experience and Contact all point to it.
- **Photo:** replace `public/naimish.png`.

## Deployment

The site is hosted on **GitHub Pages** at https://naimish3199.github.io and deploys automatically.

- Every push to the `new-portfolio-webpage` branch runs `.github/workflows/deploy.yml`, which installs, builds and publishes `dist/`. Progress is under the repo's **Actions** tab.
- One-time GitHub settings:
  - **Settings → Pages → Source:** GitHub Actions
  - **Settings → Environments → github-pages → Deployment branches:** allow `new-portfolio-webpage`
- To deploy from `main` instead, change `branches:` in the workflow file.
- Navigation uses URL hashes (`/#projects`), so there's no server-side routing to configure. `vite.config.ts` sets `base: "./"`, so the build also works under a sub-path.
- The previous site is kept in the `old-site-v1` tag.

## SEO

- `index.html` contains the page title, description, keywords, canonical URL, social-preview tags (Open Graph/Twitter, with the profile photo as the preview image) and `Person` structured data (JSON-LD) with role, employer, university and profile links.
- `public/robots.txt` and `public/sitemap.xml` point search engines at the site.
- Each section page has a visually hidden `<h1>`, and the browser tab title changes per section.
- After the first deploy, add the site in [Google Search Console](https://search.google.com/search-console) and submit `https://naimish3199.github.io/sitemap.xml`.

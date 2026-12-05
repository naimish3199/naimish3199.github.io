# naimish3199.github.io

Personal portfolio website, built with **React + TypeScript + Vite + Tailwind CSS** and deployed to **GitHub Pages** at <https://naimish3199.github.io/>.

It is a fully static single-page site with no backend.

---

## Tech stack

| Layer      | Tools |
|------------|-------|
| UI         | React 18, TypeScript, Tailwind CSS 3, lucide-react icons |
| Build      | Vite 5 |
| Deployment | `gh-pages` → `gh-pages` branch |

---

## Directory structure

```
naimish3199.github.io/
├── attached_assets/            # Static assets imported via the "@assets" alias
│   └── generated_images/
│       └── Naimish_Photo.png   # Profile photo used in the About section
│
├── client/                     # Vite root
│   ├── index.html              # HTML entry point (meta tags, fonts)
│   └── src/
│       ├── main.tsx            # React bootstrap (mounts <App /> into #root)
│       ├── App.tsx             # Page layout: puts all sections together in order
│       ├── index.css           # Tailwind layers + theme CSS variables (light/dark)
│       └── components/         # One file per page section
│           ├── Navbar.tsx
│           ├── About.tsx
│           ├── Skills.tsx
│           ├── Experience.tsx
│           ├── Education.tsx
│           ├── Publications.tsx
│           ├── Projects.tsx
│           ├── Contact.tsx
│           ├── ThemeToggle.tsx       # Light / dark mode switch
│           └── AnimatedSection.tsx   # Scroll-reveal wrapper
│
├── tailwind.config.ts          # Tailwind theme (colours map to CSS variables in index.css)
├── postcss.config.js
├── tsconfig.json               # TS config, includes path aliases
├── vite.config.ts              # Vite config (root = client/, output = dist/public, port 3000)
└── package.json
```

### Path aliases

Defined in `vite.config.ts` and `tsconfig.json`:

| Alias       | Resolves to          |
|-------------|----------------------|
| `@/*`       | `client/src/*`       |
| `@assets/*` | `attached_assets/*`  |

### Where to edit content

Each section's text and data (jobs, projects, skills, publications and so on) is written directly in its component under `client/src/components/`. For example, to add a project, edit `Projects.tsx`. To reorder or remove sections, edit `App.tsx`.

---

## Running locally

### Prerequisites

- **Node.js 20.11 or newer.** `vite.config.ts` uses `import.meta.dirname`, which older versions don't support.
- npm (comes with Node)

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

This starts the Vite dev server with hot module reload. Open:

```
http://localhost:3000
```

To use a different port:

```bash
npm run dev -- --port 5000
```

No database, server or `.env` file is needed.

### 3. Type-check (optional)

```bash
npm run check
```

---

## Building and previewing production

```bash
npm run build     # Builds the static site into dist/public
npm run preview   # Serves the built site on http://localhost:3000
```

---

## Deploying to GitHub Pages

```bash
npm run deploy
```

This runs `predeploy` (`npm run build`) first, then publishes `dist/public` to the `gh-pages` branch using the `gh-pages` package. In the repository's GitHub Pages settings, the source must be the `gh-pages` branch.

---

## npm scripts

| Script            | What it does |
|-------------------|--------------|
| `npm run dev`     | Start the Vite dev server with hot reload |
| `npm run build`   | Production build into `dist/public` |
| `npm run preview` | Serve the production build locally |
| `npm run check`   | TypeScript type-check (`tsc`) |
| `npm run deploy`  | Build, then publish `dist/public` to the `gh-pages` branch |

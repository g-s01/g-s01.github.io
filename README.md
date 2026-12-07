<!-- README: what this site is, how to run it, and how the files fit together. -->

# Gautam Sharma — Personal Website

Personal website for **Gautam Sharma** (Software Engineer, Applied AI at Meta, London), stemmed from the *Minimalist Portfolio Website* template and filled with details from `gs-cv.pdf`.

Live target: [g-s01.github.io](https://g-s01.github.io) · Source profile: [github.com/g-s01](https://github.com/g-s01)

## Run it

```bash
pnpm install   # or: npm install
pnpm dev       # or: npm run dev  →  http://localhost:5173
pnpm build     # type-check + production build into dist/
pnpm preview   # serve the production build locally
```

Deploys as a static site: publish the `dist/` output (GitHub Pages serves this repo from the domain root, matching `base: '/'` in `vite.config.ts`).

## How the files connect

Every file in the repo, and what it does at render time:

| File | Role in rendering |
| --- | --- |
| `index.html` | HTML shell. Provides `<div id="root">`, page title/meta, favicon link, and loads `src/main.tsx`. Vite replaces the module script with the bundled JS/CSS in production. |
| `src/main.tsx` | Entry point. Imports `src/index.css`, then mounts `<App />` into `#root` with React StrictMode. |
| `src/App.tsx` | The whole page. Holds all CV content as typed data arrays (`experience`, `research`, `collegeProjects`, `leadership`, `keyCourses`, `preCollege`, `skills`) and renders the intro hero (with photo), experience/research lists, the tabbed College section, the pre-college ranks card, contact rows with logos, sidebar, and footer. |
| `src/index.css` | Global styles. Imports Google Fonts + Tailwind, defines theme tokens (`--paper`, `--ink`, `--accent`, fonts), and styles every class used in `App.tsx`, including responsive breakpoints. |
| `src/vite-env.d.ts` | TypeScript types for Vite (`import.meta.env`, asset imports). No runtime output. |
| `public/favicon.svg` | `GS` monogram icon. Copied verbatim to `dist/` and referenced by `index.html`. |
| `public/gs01-pfp.jpg` | Portrait photo. Copied to `dist/`; `App.tsx` shows it in the hero, under “Based in London”. |
| `public/gautam-sharma-cv.pdf` | CV file. Copied to `dist/`; embedded by `cv.html` (never linked as a download). |
| `public/cv.html` | Standalone hosted CV page at `/cv.html`. Embeds the PDF in an iframe for in-browser reading, with a link back home and an “Open PDF” fallback. Linked from the hero and Contact. |
| `public/now/index.html` | Redirect stub: `/now/` forwards to `/#now`, where the Now view renders inside the main site (same shell/styles). |
| `vite.config.ts` | Build/dev config. Registers React + Tailwind plugins, the `@` → `src/` alias, `base: '/'`, and dev/preview ports. Vite reads this before touching any source file. |
| `tsconfig.json` | TypeScript config. Enables strict checking (`tsc --noEmit` in `pnpm build`) and mirrors the `@/*` path alias. |
| `package.json` | Manifest. Pins React/Vite/Tailwind/TypeScript versions and defines `dev` / `build` / `preview` scripts. (Strict JSON — it cannot contain comments.) |
| `.gitignore` | Keeps `node_modules/`, `dist/`, and caches out of git. No runtime effect. |
| `README.md` | This file. Documentation only; not part of the built site. |

### Render flow

```mermaid
flowchart TD
    Browser["Browser visits /"]
    Pages["GitHub Pages serves dist/"]
    Html["index.html<br/>#root + title/meta + favicon link"]
    Main["src/main.tsx<br/>createRoot + StrictMode"]
    App["src/App.tsx<br/>CV data arrays → JSX"]
    Css["src/index.css<br/>fonts, tokens, layout"]
    Favicon["public/favicon.svg<br/>GS monogram"]
    Photo["public/gs01-pfp.jpg<br/>hero portrait"]
    CvPage["public/cv.html<br/>hosted CV viewer page"]
    Cv["public/gautam-sharma-cv.pdf<br/>embedded PDF"]

    Browser --> Pages --> Html
    Html -->|"loads module script"| Main
    Html -.->|"icon"| Favicon
    Main -->|"renders"| App
    Main -->|"imports"| Css
    Css -.->|"styles classes in"| App
    App -.->|"hero image"| Photo
    App -.->|"View CV links (hero / Contact)"| CvPage
    CvPage -.->|"iframe embeds"| Cv

    subgraph Build["Build time — pnpm build / pnpm dev"]
        Pkg["package.json<br/>deps + scripts"]
        ViteCfg["vite.config.ts<br/>React + Tailwind plugins, @ alias"]
        TsCfg["tsconfig.json<br/>strict types, @/* paths"]
        Env["src/vite-env.d.ts<br/>Vite client types"]
        Vite(("Vite"))
        Dist["dist/<br/>bundled JS + CSS + favicon.svg"]

        Pkg --> Vite
        ViteCfg --> Vite
        TsCfg -.->|"type-check"| Vite
        Env -.->|"types for"| Main
        Vite -->|"bundles"| Main
        Vite -->|"copies public/"| Favicon
        Vite -->|"copies public/"| Photo
        Vite -->|"copies public/"| CvPage
        Vite -->|"copies public/"| Cv
        Vite --> Dist
    end

    Dist -.->|"deployed output"| Pages
```

Reading order for the runtime path: `index.html` → `src/main.tsx` → `src/App.tsx` (+ `src/index.css`). Everything under **Build time** only shapes how Vite produces `dist/`; it never ships as page logic.

## Editing content

All text lives in `src/App.tsx` — update the data arrays (and the hero/sidebar copy) and the page re-renders. No other file needs to change for content edits. Styles live only in `src/index.css` (the CV page has its own small inline styles).

Content was transcribed from `gs-cv.pdf` and `cv_1_page.pdf` (Meta Applied AI & Login Security, UiPath, GoQuant, Purdue/UMass research internships, IIT Guwahati college projects, leadership, key courses, and pre-college ranks). The layout, class names, and responsive behaviour are inherited from the Minimalist Portfolio Website template; Figma-specific build plugins were dropped in favour of a plain Vite config so the repo runs standalone. Page structure: the “About” tab (intro hero + profile sidebar, Explore entry cards, and Contact) is the landing page; other views are switched in `App.tsx` (`activePage`, synced to the URL hash) — “Experience & Research”, “College & Pre-College” (with Projects / Leadership / Key courses sub-tabs and the pre-college ranks card), and “Now” (also reachable via `/now/`).

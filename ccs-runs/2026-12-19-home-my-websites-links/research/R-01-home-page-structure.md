# R-01 — Research — home page structure, tool data, external link and style patterns

- From: researcher (`party-mode-researcher`, haiku)
- Research ID: R-01
- Saved to: ccs-runs/2026-12-19-home-my-websites-links/research/R-01-home-page-structure.md
- Date: 2026-12-19
- Status: complete

## Question

- 1. Structure of src/pages/index.tsx: what it renders (JSX layout, components used — react-bootstrap? Cards? headings?), with path:line. Quote at most 5 lines of the key JSX.
- 2. Where the tool list data comes from (e.g. a tools config file), its shape, and how links/cards are rendered — path:line.
- 3. Any existing external link pattern in the repo (target="_blank", rel="noopener noreferrer", bootstrap-icons like bi-box-arrow-up-right) — path:line examples.
- 4. Styling approach: SCSS modules / global scss / bootstrap utility classes used on the home page — path:line.
- 5. Is there an AppShell header/sidebar the home page sits in (src/components?), briefly — path:line.

## Findings

### 1. Home page structure (`src/pages/index.tsx`)

- Imports `Card, Col, Container, Row` from `react-bootstrap` — `src/pages/index.tsx:2`
- Imports `AppShell` and `TOOL_CATEGORIES, TOOLS` — `src/pages/index.tsx:4-5`
- Route `createFileRoute('/')` with `component: RouteComponent` — `src/pages/index.tsx:7-9`
- Layout: `<AppShell>` wraps `<Container fluid className='py-4 px-3 px-lg-4'>` — `src/pages/index.tsx:13-14`
- Heading: `<h1 className='h4 fw-bold mb-4'>All tools</h1>` — `src/pages/index.tsx:15`
- Loop over categories: `<section>` + `<h2>` (category name) + `<Row>` — `src/pages/index.tsx:17-20`
- Each tool: `<Col xs={12} sm={6} md={4} xl={3}>` > `<Card className='tool-card h-100 shadow-sm border-0 rounded-3'>` > `<Link to={tool.path}>` — `src/pages/index.tsx:22-31`
- Card content: `<i className={`bi ${tool.icon} fs-1 text-primary mb-3`} />` and `<span>{tool.name}</span>` — `src/pages/index.tsx:28-29`
- No external links on the home page today. All card links are internal TanStack `Link`s.

### 2. Tool data source

- Config file: `src/helpers/tools.ts` (134 lines).
- Type `ToolItem` = `{ name: string; path: FileRouteTypes['to']; icon: string; category: ToolCategory }` — `src/helpers/tools.ts:10-15`
- `ToolCategory` union (5 values) — `src/helpers/tools.ts:3-8`
- `TOOL_CATEGORIES: ToolCategory[]` — `src/helpers/tools.ts:17-23`
- `TOOLS: ToolItem[]` — `src/helpers/tools.ts:25` (entries like `{ name: 'JSON Viewer', path: '/json-viewer', icon: 'bi-braces', category: 'Formatters & Viewers' }` at `:26-31`)
- `path` is typed from the generated router `FileRouteTypes` (`src/router/routeTree.gen.ts`), so it only accepts registered internal routes. A type of this shape cannot hold an external URL without changing the type.
- Index renders cards by filtering `TOOLS` per category — `src/pages/index.tsx:21`.

### 3. Existing external link pattern

- `src/components/AppShell.tsx:30-38`: `<a href='/#/resume' target='_blank' rel='noopener noreferrer' className='btn btn-outline-primary btn-sm'>` with `<i className='bi bi-file-person me-1' />` and text "My Resume".
- `src/pages/resume/index.lazy.tsx:261-262` and `:276-277`: `<a href={info.github|linkedin} className='text-primary text-decoration-underline' target='_blank' rel='noopener noreferrer'>`.
- `src/pages/admin/index.lazy.tsx:50-51`: `target='_blank'` `rel='noopener noreferrer'`.
- Quoting: JSX attributes use single quotes (`target='_blank'`), matching the rest of the repo.
- `bi-box-arrow-up-right` and other `bi-box-arrow-*` icons: not used anywhere in `src/` (grep returned no match).

### 4. Styling approach

- No CSS modules seen in `src/pages/index.tsx` or its imports.
- Bootstrap utility classes only in `src/pages/index.tsx:14-29` (spacing `py-4 px-3 px-lg-4 mb-4 mb-3`, type `h4 fw-bold h6 text-uppercase text-muted fs-1 fw-medium`, color `text-primary text-dark`, surface `shadow-sm border-0 rounded-3 h-100`).
- Global styles loaded in `src/main.tsx:1-3`: `bootstrap-icons/font/bootstrap-icons.css`, `./styles/custom-bootstrap.scss`, `./styles/index.scss`.
- Project global SCSS `src/styles/index.scss`:
  - `.tool-card` hover transition/transform — `src/styles/index.scss:18-26` (used by the home card at `src/pages/index.tsx:23`)
  - `.hero-gradient` — `src/styles/index.scss:29-31` (defined but not used on the home page)
  - `.tool-sidebar` layout — `src/styles/index.scss:53-` (sidebar drawer, see Finding 5)
- Variables partial: `src/styles/_variables.scss`.
- Bootstrap is `^5.3.8`, react-bootstrap `^2.10.10`, bootstrap-icons `^1.13.1` — `package.json:24-25`, `package.json:30`.

### 5. AppShell and sidebar

- `AppShell` component: `src/components/AppShell.tsx:9`, props `children` at `:7`.
- Sticky top `Navbar` with a mobile menu button, brand "DevTools by ngmthaq", and the "My Resume" external link — `src/components/AppShell.tsx:16-40`.
- Sidebar is an `Offcanvas` (`responsive='lg'`) containing `ToolSidebar` — `src/components/AppShell.tsx:43-55`.
- Main content area: `<main className='flex-grow-1 overflow-auto'>{children}</main>` — `src/components/AppShell.tsx:57`. The home page content goes here.
- `ToolSidebar` (`src/components/ToolSidebar.tsx:9`) filters `TOOLS` by name for its search, at `src/components/ToolSidebar.tsx:17`.

## Sources

- none (codebase-only research)

## Not Found

- Dedicated CSS module files for the home page: none seen.
- `bi-box-arrow-up-right` or any `bi-box-arrow-*` icon in `src/`: none.
- A separate config for home-page extra blocks (e.g. "my websites"): none found in `src/`.

## Open Questions

- none

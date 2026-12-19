# R-01 — Research — shell, home list, styles, helpers, versions

- From: researcher (`party-mode-researcher`, haiku)
- Research ID: R-01
- Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-tools-ui-sidebar-layout/research/R-01-shell-home-styles.md
- Date: 2026-12-19
- Status: complete

## Question

- 1. src/pages/index.tsx: how is the tool list defined (item shape, count, categories, search)? List every item: name, route path, icon, category.
- 2. src/pages/_tools/route.tsx and src/pages/__root.tsx: what do they render? How does AppShell wrap things? Does home use AppShell via the same layout or separately?
- 3. src/components/AppShell.tsx and ToolPageLayout.tsx: props and structure. Which pages import ToolPageLayout, and which tool pages do NOT use it.
- 4. src/styles/: files, SCSS variables, global classes, how bootstrap is imported, dark mode / data-bs-theme use.
- 5. src/helpers/: files and exported signatures.
- 6. package.json: versions of react, react-bootstrap, bootstrap, @tanstack/react-router, sass; resizable/split or command palette libs.
- 7. index.html: theme, fonts, body classes.
- 8. Resume page at src/pages/resume: does it use AppShell.

## Findings

### 1. Home tool list (src/pages/index.tsx)

- Item shape is inline, typed in the component: `{ name: string; path: FileRouteTypes['to']; icon: string }` — `src/pages/index.tsx:12`. Only three fields. No description, no category or group, no id (list uses array index as key, `:51`).
- 25 items total (`:13`–`:37`): 24 tools + "My Resume". No categories or groups. No search input anywhere on the page.
- Rendering: a `Row` of `Col xs=12 sm=6 md=4 lg=3` cards with `<i className="bi {icon} fs-1">` and a name — `:50`–`:76`. `/resume` renders as a plain `<a target="_blank" href="/#/resume">` (`:54`–`:63`); the others as TanStack `<Link>` (`:64`–`:71`).
- Item list (line, name, path, bootstrap-icon class):
  - `:13` My Resume — `/resume` — `bi-file-person` (new tab anchor)
  - `:14` Text Generator — `/text-generator` — `bi-shuffle`
  - `:15` Mock Data Generator — `/mock-data-generator` — `bi-database-fill-gear`
  - `:16` Meta Generator — `/meta-generator` — `bi-tags`
  - `:17` NPM Script Generator — `/npm-script` — `bi-box-seam`
  - `:18` Word Counter — `/word-counter` — `bi-bar-chart-line`
  - `:19` On Key Down — `/on-key-down` — `bi-keyboard`
  - `:20` JavaScript Regex Test — `/javascript-regex-test` — `bi-search`
  - `:21` Regex Library — `/regex-library` — `bi-puzzle`
  - `:22` Minify / Prettify Tool — `/minify-prettify` — `bi-code-slash`
  - `:23` Timestamp to Date — `/timestamp-to-date` — `bi-clock`
  - `:24` String Converter — `/string-converter` — `bi-fonts`
  - `:25` JSON Viewer — `/json-viewer` — `bi-braces`
  - `:26` Markdown Viewer — `/markdown-viewer` — `bi-markdown`
  - `:27` Mermaid Viewer — `/mermaid-viewer` — `bi-diagram-3`
  - `:28` CSV Viewer — `/csv-viewer` — `bi-table`
  - `:29` JWT Decoder — `/jwt-decoder` — `bi-shield-lock`
  - `:30` MD5 — `/md5` — `bi-lock`
  - `:31` Text Diff Viewer — `/text-diff-viewer` — `bi-file-diff`
  - `:32` Color Converter — `/color-converter` — `bi-palette`
  - `:33` Image Converter — `/image-converter` — `bi-image`
  - `:34` Image → Base64 — `/image-to-base64` — `bi-image-fill`
  - `:35` Base64 Image Preview — `/base64-image-preview` — `bi-eye`
  - `:36` URL Encoder/Decoder — `/url-encoder-decoder` — `bi-link-45deg`
  - `:37` Query Params Parser — `/query-params-parser` — `bi-question-circle`
- Hero block with title and subtitle: `src/pages/index.tsx:43`–`:47`. Container `fluid='xl'` `py-5`: `:42`.
- Name mismatches vs page titles (for sidebar labels): home "Minify / Prettify Tool" vs page `Minify / Prettify`; home "Image → Base64" vs page `Image to Base64`; home "My Resume" is not a tool page.

### 2. Route wrappers

- `src/pages/__root.tsx:3`–`:9`: `createRootRoute` whose component is only `<Outlet />`. No shell here.
- `src/pages/_tools/route.tsx:5`–`:14`: `createFileRoute('/_tools')` (pathless layout, so tool URLs stay `/md5` etc.). Renders `<AppShell><Outlet /></AppShell>` (`:11`–`:13`). All 24 tool pages sit under it.
- Home does NOT use the `_tools` layout. `src/pages/index.tsx:41` renders its own `<AppShell>` around its content (`:41`–`:78`). So home and tools each mount their own AppShell instance; navigating between them remounts the shell.
- Router is hash-based: `src/router/index.ts:1` imports `createHashHistory`, `:7` `createRouter({ routeTree, ...})`. URLs look like `/#/md5`. `src/App.tsx:7` renders `<RouterProvider router={router} />`.
- Only the 3 files `__root.tsx`, `_tools/route.tsx`, `index.tsx` import AppShell (plus AppShell itself).

### 3. Components

- `src/components/AppShell.tsx`
  - Props: `type AppShellProps = { children: React.ReactNode }` — `:5`. Export `AppShell({ children })` — `:7`.
  - Structure: `div.d-flex.flex-column.min-vh-100` (`:22`) → `Navbar sticky='top' bg='white' className='border-bottom shadow-sm px-3'` (`:23`) with brand link to `/` (`:24`–`:27`) and a "My Resume" outline button `href='/#/resume'` (`:28`–`:38`) → `<main className='flex-grow-1'>{children}</main>` (`:41`) → `footer.border-top.py-3.mt-auto` (`:43`–`:84`) with a "Donate" button that toggles a QR popup (`:49`–`:78`, state `showQR` `:8`, outside-click close `:11`–`:19`) and copyright line.
  - Notes: no sidebar, no props other than children. The Navbar is a fixed top bar, the footer is in the same shell.
- `src/components/ToolPageLayout.tsx`
  - Props: `type ToolPageLayoutProps = { title: string; icon: string; fluid?: true | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'; children: React.ReactNode }` — `:4`–`:9`. Export `ToolPageLayout({ title, icon, fluid = 'xl', children })` — `:11`.
  - Structure: `Container fluid={fluid} className='py-4'` (`:13`) → row with "Back to Home" button-link to `/` (`:14`–`:21`) → centered `<i className="bi {icon} display-5 text-primary mb-2 d-block">` + `<h1 className='fw-bold'>{title}</h1>` (`:22`–`:27`) → `{children}` (`:28`).
  - No tool passes `fluid`; all use the default `xl`.
- ToolPageLayout importers (all 24 tool pages import it from `../../../components/ToolPageLayout`, use it once, open `<ToolPageLayout title=… icon=…>` and close it):
  - base64-image-preview (`:89`–`:142`), color-converter (`:119`–`:261`), csv-viewer (`:28`–`:84`), image-converter (`:49`–`:126`), image-to-base64 (`:56`–`:139`), javascript-regex-test (`:39`–`:129`), json-viewer (`:30`–`:75`), jwt-decoder (`:45`–`:116`), markdown-viewer (`:18`–`:62`), md5 (`:124`–`:171`), mermaid-viewer (`:88`–`:133`), meta-generator (`:54`–`:133`), minify-prettify (`:49`–`:113`), mock-data-generator (`:191`–`:240`), npm-script (`:100`–`:248`), on-key-down (`:35`–`:69`), query-params-parser (`:40`–`:94`), regex-library (`:63`–`:81`), string-converter (`:57`–`:118`), text-diff-viewer (`:45`–`:99`), text-generator (`:135`–`:203`), timestamp-to-date (`:50`–`:109`), url-encoder-decoder (`:30`–`:97`), word-counter (`:21`–`:80`).
  - Each `index.lazy.tsx` file is at `src/pages/_tools/<slug>/index.lazy.tsx`.
- Tool pages that do NOT use ToolPageLayout: none. All 24 do.
- Titles and icons passed to ToolPageLayout (same as the home list, except the noted name differences): Base64 Image Preview `bi-eye`, Color Converter `bi-palette`, CSV Viewer `bi-table`, Image Converter `bi-image`, Image to Base64 `bi-image-fill`, JavaScript Regex Test `bi-search`, JSON Viewer `bi-braces`, JWT Decoder `bi-shield-lock`, Markdown Viewer `bi-markdown`, MD5 `bi-lock`, Mermaid Viewer `bi-diagram-3`, Meta Generator `bi-tags`, Minify / Prettify `bi-code-slash`, Mock Data Generator `bi-database-fill-gear`, NPM Script Generator `bi-box-seam`, On Key Down `bi-keyboard`, Query Params Parser `bi-question-circle`, Regex Library `bi-puzzle`, String Converter `bi-fonts`, Text Diff Viewer `bi-file-diff`, Text Generator `bi-shuffle`, Timestamp to Date `bi-clock`, URL Encoder / Decoder `bi-link-45deg`, Word Counter `bi-bar-chart-line`.

### 4. Styles

- Files in `src/styles/`: `_variables.scss`, `custom-bootstrap.scss`, `index.scss`. No CSS modules, no other stylesheets.
- Bootstrap import chain:
  - `src/main.tsx:1` imports `bootstrap-icons/font/bootstrap-icons.css`.
  - `src/main.tsx:2` imports `./styles/custom-bootstrap.scss`.
  - `src/styles/custom-bootstrap.scss:1` `@import './_variables.scss'`, then `:2` `@import '../../node_modules/bootstrap/scss/bootstrap.scss'` (full Bootstrap SCSS, compiled with our variables). Body font `:4`–`:6`.
  - `src/main.tsx:3` imports `./styles/index.scss`.
  - Bootstrap JS is not imported. Components come from react-bootstrap.
- SCSS variables in `src/styles/_variables.scss`:
  - Colors `:4`–`:13`: `$white`, `$black`, `$primary: #0b5cff`, `$secondary`, `$success`, `$info`, `$warning`, `$danger`, `$light: #f8f9fa`, `$dark: #212529`. `$theme-colors` map `:14`–`:23`.
  - Body `:28`–`:29`: `$body-bg: $light`, `$body-color: $dark`.
  - Typography `:34`–`:52`: `$font-family-sans-serif` starts with `'Inter'` then system stack (`:34`–`:42`), `$font-family-base`, `$font-size-base: 1rem` (`:44`), `$font-size-sm` (`:46`), `$headings-font-weight: 600` (`:50`).
  - Spacing `$spacer: 1rem` `:57`, `$spacers` map `:58`–`:82`.
  - Radii `:87`–`:91` (`$border-radius: 0.375rem`, `$border-radius-lg`, `$border-radius-sm`), `$card-border-radius: 0.625rem` (`:112`).
  - Shadows `:96`–`:98`.
  - Custom z-index: `$zindex-navbar: 1040` (`:106`) plus the Bootstrap-style scale `:103`–`:110`.
  - Utility section is empty (`:115`–`:116`).
- Global classes in `src/styles/index.scss`:
  - `.cursor-pointer` `:1`.
  - `body` smoothing `:6`–`:9`.
  - `.tool-card` with hover lift (box-shadow and translateY(-2px)) `:12`–`:20`.
  - `.hero-gradient` `:23`–`:25`.
  - `.code-output` dark code block (`#1e1e1e` bg, `#d4d4d4` text, monospace) `:28`–`:38`.
  - `.navbar-brand` weight and letter-spacing `:41`–`:44`.
  - No sidebar, layout, or split-pane classes exist.
- Dark mode: none. No `data-bs-theme` and no `prefers-color-scheme` in `src` (grep returned no hits). Only `'data-color-mode': 'light'` is set, for the markdown preview (`src/pages/_tools/markdown-viewer/index.lazy.tsx:51`) and mermaid (`src/pages/_tools/mermaid-viewer/index.lazy.tsx:122`).

### 5. Helpers (src/helpers/)

- Files: `copy.ts`, `firebase.ts`, `resume.ts`. No other files.
- `src/helpers/copy.ts:1` — `export function copyToClipboard(text: string): void` (calls `navigator.clipboard.writeText` then `alert('Copied to clipboard!')`, `:2`).
- `src/helpers/firebase.ts` — `export const app` (`:5`, `initializeApp`), `export const db` (`:14`, `getFirestore`), `export const auth` (`:15`, `getAuth`).
- `src/helpers/resume.ts`:
  - Types: `WorkExperience` `:5`, `Award` `:11`, `Education` `:17`, `Project` `:24`, `ResumeInfo` `:34`.
  - `export function emptyResume(): ResumeInfo` — `:69`.
  - `export function normalizeResume(raw: unknown): ResumeInfo` — `:87`.
  - `export async function getResume(): Promise<ResumeInfo | null>` — `:129`.
  - `export async function saveResume(info: ResumeInfo): Promise<void>` — `:134`.

### 6. package.json and installed versions

- Declared (`package.json`): `react` `^19.2.0` (`:29`), `react-bootstrap` `^2.10.10` (`:30`), `bootstrap` `^5.3.8` (`:24`), `@tanstack/react-router` `^1.141.6` (`:22`), `sass` `^1.97.0` (devDependency, `:53`). Also `bootstrap-icons` `^1.13.1` (`:25`), `@popperjs/core` (`:21`).
- Installed in `node_modules` (read from each package.json): react 19.2.3, react-bootstrap 2.10.10, bootstrap 5.3.8, @tanstack/react-router 1.141.6, sass 1.97.0.
- Resizable, split-pane or command palette libs: none in `package.json` and none in `yarn.lock` (checked for react-resizable-panels, react-split-pane, split.js, allotment, cmdk, kbar, react-hotkeys-hook, react-mosaic-component, react-split). Lockfile is `yarn.lock` (no package-lock.json).

### 7. index.html

- `index.html:2` `lang="en"`. Title `:4` "Developer Tools to Boost Productivity". Favicon `:5` `/favicon.png`. Viewport meta `:7`. OG/Twitter meta `:8`–`:27`.
- `index.html:29` `<body>` has no class attributes and no inline style. Only `<div id="root">` and the module script (`:30`–`:31`).
- No font `<link>` (no Google Fonts). `Inter` is named in `_variables.scss:35` but never loaded, so the system stack is what renders.
- No `data-bs-theme` on `<html>` and no `theme-color` meta.

### 8. Resume page

- `src/pages/resume/index.lazy.tsx` does not import or use AppShell (no AppShell in that file). It renders its own `Container` (`:42`, `:50`, `:57`) and a full-height loading state (`:31`). Route is `createLazyFileRoute('/resume/')` at `:8`. It sets its own `document.title` (`:26`) and uses `window.print()` (`:16`).

## Sources

- none (codebase-only research)

## Not Found

- No sidebar, command palette, search input, resizable panel, or categories anywhere in `src` (checked by reading `src/pages/index.tsx` and the lockfile).
- Dark mode / `data-bs-theme`: none in `src` and `index.html`.
- Graph note: `graphify query` output was truncated (64 of 139 nodes). Facts above were confirmed by reading the raw files at the located lines.

## Open Questions

- none

# R-01 Codebase: routing, resume page, env, tooling

Status: complete (node_modules not installed, so plugin internals were not read; see Q1 note)

## 1. Routing

- Root: `src/pages/__root.tsx:3-9` `createRootRoute` renders a bare `<Outlet/>`. No layout here.
- Home: `src/pages/index.tsx:7` `createFileRoute('/')`. Renders its own `<AppShell>` (`index.tsx:41`).
- Tools layout: `src/pages/_tools/route.tsx:5` `createFileRoute('/_tools')`. Wraps `<Outlet/>` in `<AppShell>` (`route.tsx:10-13`). The `_tools` segment is a pathless layout, so tool URLs stay `/json-viewer` etc.
- **/resume is NOT inside _tools.** `src/router/routeTree.gen.ts:98-103` shows `/resume/` with `getParentRoute: () => rootRouteImport`. It has no AppShell, so the resume page is a full-page document with no navbar or footer.
- AppShell: `src/components/AppShell.tsx` is a plain component (not a route). It holds the sticky navbar (brand + "My Resume" link `:29-37`, href `/#/resume`, target _blank), `<main>` (`:41`), footer with Donate QR (`:43-84`). Only index and `_tools/route` use it.
- ToolPageLayout: `src/components/ToolPageLayout.tsx:11` takes `{title, icon, fluid, children}`. Renders Back-to-Home link, icon, h1 title, then children. Used inside each tool page (example: `_tools/json-viewer/index.lazy.tsx:30`).
- Tool list: there is no sidebar. The tool list is the inline `items` array in `src/pages/index.tsx:12-38` (name, path typed as `FileRouteTypes['to']`, bootstrap icon). Grid is rendered at `index.tsx:50-76`. Resume entry is special-cased to a plain `<a href='/#/resume' target=_blank>` (`index.tsx:54-63`), not a `Link`.
- Router: `src/router/index.ts:5` hash history (`createHashHistory`), `defaultPreload: 'intent'`, `scrollRestoration: true`. So real URLs are `/#/resume`, `/#/json-viewer`. `src/App.tsx:7` mounts RouterProvider. `src/main.tsx:1-3` imports bootstrap-icons css and two scss files.
- Adding a top-level route (e.g. /admin): pattern is a folder with only a lazy file, e.g. `src/pages/resume/index.lazy.tsx:50` `createLazyFileRoute('/resume/')`. No non-lazy index file exists for resume or tools. The non-lazy part is generated.
- routeTree generation: `vite.config.ts:7-15` configures `tanstackRouter({ routesDirectory: './src/pages', generatedRouteTree: './src/router/routeTree.gen.ts', routeFileIgnorePrefix: '-', autoCodeSplitting: true, quoteStyle: 'single' })`. The generated file is `src/router/routeTree.gen.ts` (750 lines, `// @ts-nocheck`, "do not edit" header). Based on the plugin's documented behavior, it regenerates on `vite dev` file changes and on `vite build` start. NOT verified by running (node_modules absent). Caveat: the generated file is checked in and was not regenerated in this run.
- Home page also needs the new tool added to the `items` array (`index.tsx:12`) if it should show in the grid. The `FileRouteTypes['to']` type only knows routes present in the generated tree, so the route file must exist first.

## 2. Resume page (`src/pages/resume/index.lazy.tsx`)

Types (all local, not exported):
- `WorkExperience` (:5-9): company, duration, position
- `Award` (:11-15): title, issuer, date
- `Education` (:17-22): school, duration, degree, **descrioptions: string[]** (typo, :21)
- `Project` (:24-32): name, role, company?, duration?, description: string[], keyFeatures: string[], technologies: string[]
- `ResumeInfo` (:34-48): jobTitle, gender, email, phone, name, englishName, github, linkedin, generalInformations: string[], workExperiences: WorkExperience[], **awardsAndcertificates: Award[]** (typo casing, :45), educations: Education[], projects: Project[]

Fetch:
- `:63` `fetch(import.meta.env.VITE_GG_SHEET_PROFILE_URL as string)` inside `useEffect` `:61-75` (no deps, runs once; no AbortController).
- `:64-74` `.json()` then `setInfo(data)`. Errors: only `console.error` (`:72-74`). No error state.
- Doc title set at `:77-79`.

Loading UI: `:81-90` when `info` is null, shows react-bootstrap `Spinner` + "Loading Resume...". **If fetch fails the spinner stays forever.** No error UI exists. `info` is not validated, so a missing array field would throw at render (e.g. `info.generalInformations.map` `:122`).

Where fields render:
- Header row `:94-114`: jobTitle, gender, email (mailto), phone (tel), Export button (`window.print()` via `handleExport` `:57-59`). Gender/email/phone hidden below md (`d-none d-md-flex`).
- Name block `:116-117`: name (h2), (englishName).
- General Information `:120-125`: generalInformations list.
- Work Experiences table `:130-147`: company, duration, position.
- Recent Projects `:152-183`: name, "role · company · duration" (filters empty), description list, keyFeatures list, technologies joined by ", " (`:177`). Uses `<hr/>` between items.
- Awards and Certificates table `:190-207`: title, issuer, date.
- Education table `:213-240`: school + "(duration)", degree, descrioptions list.
- Contact Me table `:246-320`: name, englishName, gender, phone, email, github (link), linkedin (link).

Note: `ToolPageLayout`/AppShell are not used on this page. Styling is Bootstrap utility classes plus `Container`, `Table`, `Spinner` from react-bootstrap.

## 3. Env and deploy

- `import.meta.env` usages in src: only `src/pages/resume/index.lazy.tsx:63` (`VITE_GG_SHEET_PROFILE_URL`).
- `process.env` usage: only `deploy.cjs:23` (`VITE_WEB_GH_TOKEN`).
- `.env.example` key names: `VITE_WEB_GH_TOKEN`, `VITE_GG_SHEET_PROFILE_URL` (values not read).
- No `vite-env.d.ts` anywhere in repo. No `ImportMetaEnv` declaration. So `import.meta.env` is typed as Vite's default `any`-like record and the code uses `as string` (`resume/index.lazy.tsx:63`). Adding a new VITE_ var needs no declaration, but a typed declaration would need a new file.
- `deploy.cjs`:
  - `:1` `require('dotenv').config({ path: '.env.local' })` (loads `.env.local`, not `.env`).
  - `:23` reads `process.env.VITE_WEB_GH_TOKEN`.
  - `:24-32` runs: `rm -rf ./dist`, `yarn build`, then in `dist/` does `git init`, `git branch -M main`, `git add --all`, `git commit -m "Auto deploy from script (<UTC date>)"`, and `git push --set-upstream -f https://<token>@github.com/ngmthaq/ngmthaq.github.io.git main`. Force-pushes the built `dist` to the `ngmthaq/ngmthaq.github.io` repo.
- Script reference: **no package.json script references deploy.cjs** (`package.json` scripts: dev, build, lint, format, preview, prepare). It is run manually as `node deploy.cjs` (not confirmed in docs; README has no deploy mention).
- dotenv: used only in `deploy.cjs:1`. It is a runtime dependency in package.json (`"dotenv": "^17.2.3"`), though only the deploy script needs it.
- Package name in package.json is `src.ngmthaq.github.io` (`package.json:2`).
- `.gitignore` ignores `*.local` (so `.env.local` is ignored) and `dist`.

## 4. Tooling

- `tsconfig.json:2-3` solution file referencing `tsconfig.app.json` and `tsconfig.node.json`.
- `tsconfig.app.json` (include `src`):
  - `strict: true` (:20)
  - `noUnusedLocals: true` (:21), `noUnusedParameters: true` (:22)
  - `verbatimModuleSyntax: true` (:14) → type-only imports need `import type`
  - `erasableSyntaxOnly: true` (:23) → no enums/namespaces/parameter properties
  - `noFallthroughCasesInSwitch` (:24), `noUncheckedSideEffectImports` (:25)
  - `moduleDetection: force`, `allowImportingTsExtensions` (:13), `noEmit`, `jsx: react-jsx` (:17)
  - `types: ["vite/client"]` (:8). Required for `import.meta.env` typing.
  - target ES2022, lib ES2022+DOM.
- `tsconfig.node.json` same strictness; include `vite.config.ts`.
- `eslint.config.js` (flat config):
  - Extends js recommended, typescript-eslint recommended, react-hooks flat recommended, react-refresh vite, eslint-config-prettier (:14-21). Applies to `**/*.{ts,tsx}` only (:14).
  - `prettier/prettier: error` (:31).
  - `import/order` (:32-42): groups builtin, external, internal, parent, sibling, index; `newlines-between: always`; alphabetize asc, caseInsensitive.
  - `globalIgnores(['dist'])` (:12). `routeTree.gen.ts` is not ignored in eslint, but it has `/* eslint-disable */` at top.
- `.prettierrc`: semi, singleQuote, jsxSingleQuote, trailingComma all, tabWidth 2, printWidth 100, arrowParens avoid, endOfLine lf.
- `.husky/pre-commit:1` `yarn lint-staged`. `package.json` `lint-staged` (`**/*`) runs `eslint .` (no --fix, no prettier run separately). `prepare: husky`.
- Test framework: **none** (no vitest, jest, playwright, testing-library in package.json; no test files in src).
- Verification commands available:
  - `yarn build` = `tsc -b && vite build` (typecheck + build). Main check.
  - `yarn lint` = `eslint . --fix` (WRITES fixes). `yarn format` = `prettier --write .` (writes).
  - Pre-commit: `eslint .` via lint-staged.
  - No standalone `typecheck` script.

## 5. Reusable pieces

- Helpers: only `src/helpers/copy.ts:1-3` `copyToClipboard(text)` → `navigator.clipboard.writeText` then `alert('Copied to clipboard!')`. Used by meta-generator, md5, image-to-base64, url-encoder-decoder, minify-prettify (grep hits).
- No toast system, no custom Modal. Feedback pattern is react-bootstrap `Alert variant='danger'` for errors (`_tools/json-viewer/index.lazy.tsx:58`) and `alert()` for copy success. Muted empty-state text `<p className='text-muted'>` (`json-viewer:70`).
- No forms folder and no shared form component. Each tool builds its own form from react-bootstrap `Form.Control`, `Form.Group`, `Form.Label` (check text-generator / meta-generator for Form.Group usage).
- react-bootstrap imports in use: `Row`, `Col`, `Card` (with `Card.Body`, `Card.Title`), `Form` (`Form.Control as='textarea'`), `Button`, `Alert`, `Container`, `Table`, `Spinner`, `Navbar`, `Nav`.
- Shared style classes in `src/styles/index.scss`: `.cursor-pointer` (:1), `.tool-card` (:12), `.hero-gradient` (:23). Theme vars in `src/styles/_variables.scss` and `custom-bootstrap.scss`.

Example pages to copy style from:
- `src/pages/_tools/json-viewer/index.lazy.tsx` (textarea input + output card side by side; `Alert variant='danger'`; `ToolPageLayout`; `Row xs={1} md={1} lg={2} xl={2} xxl={2}` grid; `Card className='h-100 shadow-sm border-0 rounded-3'`; `<i className='bi bi-pencil text-primary' />` card title icons).
- `src/pages/_tools/meta-generator/index.lazy.tsx` (multi-field `useState` form, generate button, output and copy; `copyToClipboard` import at :6).
- `src/pages/_tools/text-generator/index.lazy.tsx` (Form + Button + copy helper; imports at :1-6).

Style pattern (prettier-enforced): single quotes in JSX attributes (`className='...'`), arrow functions without parens for single arg (`e => ...`), printWidth 100.

## 6. index.html and public/

- `index.html:4` title: "Developer Tools to Boost Productivity".
- `index.html:5` favicon: `https://ngmthaq.github.io/favicon.png` (absolute github.io URL).
- `index.html:8-27` og/twitter/description metas. `og:url` `:22` = `https://ngmthaq.github.io/`. `og:image` `:23` and `twitter:image` `:24` = `https://ngmthaq.github.io/qr-code.png`. `og:site_name` `:25` = "Victor Dev Tools". `twitter:card` `:27` summary_large_image.
- No base path in vite.config.ts (no `base:`). No `basename` in router. Hash history means no base path is needed for routing. Assets use absolute `/` paths (`/qr-code.png` at `AppShell.tsx:75`, `/src/main.tsx` in index.html:31).
- public/ contains only `favicon.png` and `qr-code.png`. **No CNAME, no 404.html, no robots.txt, no .nojekyll.** Only github reference in public/ is none (grep hit only in index.html).
- README.md mentions github (grep hit). Not read in detail.

## Open / not verified

- Vite plugin regeneration behavior: documented, not verified (node_modules not installed; not run).
- `.claude/PROJECT_OVERVIEW.md` and `CODING_CONVENTIONS.md` not read (not in question list).
- `.env.local` contents and `.env*` values intentionally not read.

Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-firebase-resume-admin/research/R-01-codebase-routing-resume.md

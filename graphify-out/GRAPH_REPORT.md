# Graph Report - ngmthaq20.web.app  (2026-12-19)

## Corpus Check
- 80 files · ~50,357 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .scss 3, .example 1)

## Summary
- 626 nodes · 1129 edges · 30 communities (27 shown, 3 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a6f0d98f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ToolPageLayout
- routeTree.gen.ts
- package.json
- Title: Plan — Firebase Hosting, Firestore resume, admin portal
- devDependencies
- compilerOptions
- compilerOptions
- dependencies
- index.tsx
- react
- ResumeEditor.tsx
- Findings
- Findings
- eslint.config.js
- Findings
- Plan — "My websites" links on the home page (approved v1, hard-coded)
- Plan — Tools UI: sidebar + stacked layout
- Findings
- tsconfig.json
- scripts
- Coding Conventions
- Plan: Modernize UI across all tool pages (except /resume)
- R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project
- vite.config.ts
- Pipeline run: home page "my websites" links
- R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions
- ngmthaq20.web.app
- Pipeline run — Firebase resume admin
- Pipeline run — Tools UI: sidebar + stacked layout
- graphify

## God Nodes (most connected - your core abstractions)
1. `ToolPageLayout()` - 57 edges
2. `ToolPanel()` - 51 edges
3. `react-bootstrap` - 37 edges
4. `react` - 36 edges
5. `@tanstack/react-router` - 35 edges
6. `CopyButton()` - 32 edges
7. `useDebouncedValue()` - 21 edges
8. `compilerOptions` - 20 edges
9. `compilerOptions` - 18 edges
10. `Plan — Tools UI: sidebar + stacked layout` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Functional Requirements` --references--> `AppShell()`  [INFERRED]
  docs/01-06-2026-16-00-00-modernize-ui-all-tool-pages.md → src/components/AppShell.tsx
- `Shared facts` --references--> `ToolPageLayout()`  [INFERRED]
  ccs-runs/2026-12-18-tools-ui-sidebar-layout/research/R-04-tools-group-c.md → src/components/ToolPageLayout.tsx
- `Risks & Assumptions` --references--> `ToolPageLayout()`  [INFERRED]
  docs/01-06-2026-16-00-00-modernize-ui-all-tool-pages.md → src/components/ToolPageLayout.tsx
- `Changes from v1` --references--> `normalizeResume()`  [INFERRED]
  ccs-runs/2026-12-18-firebase-resume-admin/plan-2.md → src/helpers/resume.ts
- `1. Home page structure (`src/pages/index.tsx`)` --references--> `AppShell()`  [INFERRED]
  ccs-runs/2026-12-19-home-my-websites-links/research/R-01-home-page-structure.md → src/components/AppShell.tsx

## Import Cycles
- None detected.

## Communities (30 total, 3 thin omitted)

### Community 0 - "ToolPageLayout"
Cohesion: 0.05
Nodes (73): 8. jwt-decoder — `src/pages/_tools/jwt-decoder/index.lazy.tsx`, 6. mock-data-generator — `src/pages/_tools/mock-data-generator/index.lazy.tsx`, @faker-js/faker, CopyButton(), handleClick(), show(), CopyButtonProps, CopyState (+65 more)

### Community 1 - "routeTree.gen.ts"
Cohesion: 0.05
Nodes (39): Route, Route, Route, AdminIndexLazyRouteImport, FileRoutesByFullPath, FileRoutesById, FileRoutesByPath, FileRoutesByTo (+31 more)

### Community 2 - "package.json"
Cohesion: 0.11
Nodes (17): lint-staged, name, private, type, version, babel-plugin-react-compiler, bootstrap, firebase-tools (+9 more)

### Community 3 - "Title: Plan — Firebase Hosting, Firestore resume, admin portal"
Cohesion: 0.14
Nodes (13): Approach Summary / Goal, Context, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, References, Risks & Assumptions (+5 more)

### Community 4 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, babel-plugin-react-compiler, eslint, eslint-config-prettier, @eslint/js, eslint-plugin-import, eslint-plugin-prettier, eslint-plugin-react-hooks (+15 more)

### Community 5 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+13 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 7 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, bootstrap, bootstrap-icons, diff, @faker-js/faker, firebase, mermaid, @popperjs/core (+6 more)

### Community 8 - "index.tsx"
Cohesion: 0.07
Nodes (31): Approach Summary / Goal, 1. Home page structure (`src/pages/index.tsx`), 2. Tool data source, 3. Existing external link pattern, 4. Styling approach, 5. AppShell and sidebar, Findings, Not Found (+23 more)

### Community 9 - "react"
Cohesion: 0.06
Nodes (38): 1. base64-image-preview — `src/pages/_tools/base64-image-preview/index.lazy.tsx`, 3. mermaid-viewer — `src/pages/_tools/mermaid-viewer/index.lazy.tsx`, bootstrap-icons, diff, mermaid, react-dom, react-json-view, @tanstack/react-router (+30 more)

### Community 10 - "ResumeEditor.tsx"
Cohesion: 0.06
Nodes (60): Code Spec, Conventions for this spec, Code Spec, Conventions for this spec, 2. Resume page (`src/pages/resume/index.lazy.tsx`), 5. Helpers (src/helpers/), Findings, Not Found (+52 more)

### Community 11 - "Findings"
Cohesion: 0.09
Nodes (22): Change, Plan v2 — Tools UI: sidebar + stacked layout (change to v1), Test cases, 1. markdown-viewer — `src/pages/_tools/markdown-viewer/index.lazy.tsx`, 2. md5 — `src/pages/_tools/md5/index.lazy.tsx`, 4. meta-generator — `src/pages/_tools/meta-generator/index.lazy.tsx`, 5. minify-prettify — `src/pages/_tools/minify-prettify/index.lazy.tsx`, 7. npm-script — `src/pages/_tools/npm-script/index.lazy.tsx` (+14 more)

### Community 12 - "Findings"
Cohesion: 0.10
Nodes (20): 1. query-params-parser — `src/pages/_tools/query-params-parser/index.lazy.tsx`, 2. regex-library — `src/pages/_tools/regex-library/index.lazy.tsx`, 3. string-converter — `src/pages/_tools/string-converter/index.lazy.tsx`, 4. text-diff-viewer — `src/pages/_tools/text-diff-viewer/index.lazy.tsx`, 5. text-generator — `src/pages/_tools/text-generator/index.lazy.tsx`, 6. timestamp-to-date — `src/pages/_tools/timestamp-to-date/index.lazy.tsx`, 7. url-encoder-decoder — `src/pages/_tools/url-encoder-decoder/index.lazy.tsx`, 8. word-counter — `src/pages/_tools/word-counter/index.lazy.tsx` (+12 more)

### Community 13 - "eslint.config.js"
Cohesion: 0.20
Nodes (9): eslint, eslint-config-prettier, @eslint/js, eslint-plugin-import, eslint-plugin-prettier, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals (+1 more)

### Community 14 - "Findings"
Cohesion: 0.13
Nodes (14): 2. color-converter — `src/pages/_tools/color-converter/index.lazy.tsx`, 3. csv-viewer — `src/pages/_tools/csv-viewer/index.lazy.tsx`, 4. image-converter — `src/pages/_tools/image-converter/index.lazy.tsx`, 5. image-to-base64 — `src/pages/_tools/image-to-base64/index.lazy.tsx`, 6. javascript-regex-test — `src/pages/_tools/javascript-regex-test/index.lazy.tsx`, 7. json-viewer — `src/pages/_tools/json-viewer/index.lazy.tsx`, Findings, Not Found (+6 more)

### Community 15 - "Plan — "My websites" links on the home page (approved v1, hard-coded)"
Cohesion: 0.29
Nodes (6): Code Spec (v1), Functional Requirements, Plan — "My websites" links on the home page (approved v1, hard-coded), References, Task List, Test Cases (Skip-Testing)

### Community 16 - "Plan — Tools UI: sidebar + stacked layout"
Cohesion: 0.05
Nodes (41): Approach Summary / Goal, Changes from v1, Context, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, References (+33 more)

### Community 17 - "Findings"
Cohesion: 0.14
Nodes (13): 1. Home tool list (src/pages/index.tsx), 2. Route wrappers, 3. Components, 4. Styles, 6. package.json and installed versions, 7. index.html, 8. Resume page, Findings (+5 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, lint, prepare, preview

### Community 20 - "Coding Conventions"
Cohesion: 0.17
Nodes (11): Coding Conventions, Error Handling, Formatting (Prettier), Imports (ESLint `import/order`), Naming, Project Structure, Route Pattern, State (+3 more)

### Community 21 - "Plan: Modernize UI across all tool pages (except /resume)"
Cohesion: 0.17
Nodes (11): Approach Summary, Files in Scope, Functional Requirements, Modified files, New files, Non-Functional Requirements, Open Questions / Blockers, Plan: Modernize UI across all tool pages (except /resume) (+3 more)

### Community 22 - "R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project"
Cohesion: 0.18
Nodes (10): 1. Versions and modular imports, 2. firebase.json, .firebaserc, 3. firestore.rules (rules_version = '2'), 4. Client sign-up and disabling it, 5. Is the web config safe in client code?, 6. Firestore document limits (single resume document), 7. Deploy commands, Not Found / gaps (+2 more)

### Community 23 - "vite.config.ts"
Cohesion: 0.50
Nodes (3): @tanstack/router-plugin, vite, @vitejs/plugin-react

### Community 26 - "R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions"
Cohesion: 0.33
Nodes (5): 1. Minimum IAM roles (service account JSON key), 2. Does firebase-tools pick up GOOGLE_APPLICATION_CREDENTIALS from google-github-actions/auth?, 3. Current major versions (as shown on GitHub Releases pages), R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions, Sources

### Community 27 - "ngmthaq20.web.app"
Cohesion: 0.33
Nodes (5): Deploy, Firebase setup (once), GitHub Actions setup, ngmthaq20.web.app, Setup

### Community 29 - "Pipeline run — Firebase resume admin"
Cohesion: 0.40
Nodes (4): Decisions, Pipeline run — Firebase resume admin, Request, Stages

### Community 30 - "Pipeline run — Tools UI: sidebar + stacked layout"
Cohesion: 0.40
Nodes (4): Decisions, Pipeline run — Tools UI: sidebar + stacked layout, Request, Stages

## Knowledge Gaps
- **12 isolated node(s):** `@popperjs/core`, `bootstrap`, `@types/node`, `@types/react`, `@types/react-dom` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 362 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ToolPageLayout()` connect `ToolPageLayout` to `index.tsx`, `react`, `ResumeEditor.tsx`, `Findings`, `Findings`, `Plan — Tools UI: sidebar + stacked layout`, `Plan: Modernize UI across all tool pages (except /resume)`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `ToolPageLayout()` (e.g. with `2. Resume page (`src/pages/resume/index.lazy.tsx`)` and `5. Reusable pieces`) actually correct?**
  _`ToolPageLayout()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@popperjs/core`, `bootstrap`, `@types/node` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ToolPageLayout` be split into smaller, more focused modules?**
  _Cohesion score 0.05112279025322503 - nodes in this community are weakly interconnected._
- **Why does `react-bootstrap` connect `ResumeEditor.tsx` to `ToolPageLayout`, `package.json`, `index.tsx`, `react`, `Findings`, `Findings`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `ToolPanel()` (e.g. with `Approach Summary / Goal` and `Code Spec`) actually correct?**
  _`ToolPanel()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.053426248548199766 - nodes in this community are weakly interconnected._
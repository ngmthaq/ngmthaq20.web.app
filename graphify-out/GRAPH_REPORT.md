# Graph Report - ngmthaq20.web.app  (2026-12-19)

## Corpus Check
- 75 files · ~47,742 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .scss 3, .example 1)

## Summary
- 585 nodes · 1066 edges · 33 communities (31 shown, 2 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 96 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `caa99538`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ToolPageLayout
- routeTree.gen.ts
- package.json
- index.ts
- devDependencies
- compilerOptions
- compilerOptions
- dependencies
- index.tsx
- mermaid-viewer/index.lazy.tsx
- ResumeEditor.tsx
- Findings
- Findings
- scripts
- Findings
- Title: Plan — Firebase Hosting, Firestore resume, admin portal
- Title: Plan — Firebase Hosting, Firestore resume, admin portal
- Findings
- tsconfig.json
- Plan — Tools UI: sidebar + stacked layout
- Coding Conventions
- Plan: Modernize UI across all tool pages (except /resume)
- R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project
- copyToClipboard
- eslint.config.js
- __root.tsx
- R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions
- ngmthaq20.web.app
- query-params-parser/index.lazy.tsx
- Pipeline run — Firebase resume admin
- Pipeline run — Tools UI: sidebar + stacked layout
- vite.config.ts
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
- `Approach Summary / Goal` --references--> `AppShell()`  [INFERRED]
  ccs-runs/2026-12-18-tools-ui-sidebar-layout/plan.md → src/components/AppShell.tsx

## Import Cycles
- None detected.

## Communities (33 total, 2 thin omitted)

### Community 0 - "ToolPageLayout"
Cohesion: 0.08
Nodes (67): Approach Summary / Goal, react, react-bootstrap, @tanstack/react-router, CopyButton(), CopyButtonProps, CopyState, ToolPageLayout() (+59 more)

### Community 1 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (54): AdminIndexLazyRouteImport, FileRoutesByFullPath, FileRoutesByTo, IndexRoute, ResumeIndexLazyRouteImport, RootRouteChildren, @tanstack/react-router, ToolsBase64ImagePreviewIndexLazyRoute (+46 more)

### Community 2 - "package.json"
Cohesion: 0.10
Nodes (20): lint-staged, name, private, type, version, babel-plugin-react-compiler, bootstrap, diff (+12 more)

### Community 3 - "index.ts"
Cohesion: 0.18
Nodes (8): bootstrap-icons, react-dom, App(), hashHistory, Register, router, @tanstack/react-router, routeTree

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
Cohesion: 0.11
Nodes (17): Additional Information, Environment, Pages, PROJECT OVERVIEW, Routing, Scripts, AppShell(), AppShellProps (+9 more)

### Community 9 - "mermaid-viewer/index.lazy.tsx"
Cohesion: 0.28
Nodes (7): 3. mermaid-viewer — `src/pages/_tools/mermaid-viewer/index.lazy.tsx`, mermaid, @uiw/react-markdown-preview, Code(), randomid(), Route, ToolsMermaidViewerIndexLazyRoute

### Community 10 - "ResumeEditor.tsx"
Cohesion: 0.06
Nodes (51): Code Spec, Conventions for this spec, Code Spec, Conventions for this spec, 1. Routing, 2. Resume page (`src/pages/resume/index.lazy.tsx`), 3. Env and deploy, 4. Tooling (+43 more)

### Community 11 - "Findings"
Cohesion: 0.08
Nodes (24): Change, Plan v2 — Tools UI: sidebar + stacked layout (change to v1), Test cases, 1. markdown-viewer — `src/pages/_tools/markdown-viewer/index.lazy.tsx`, 2. md5 — `src/pages/_tools/md5/index.lazy.tsx`, 4. meta-generator — `src/pages/_tools/meta-generator/index.lazy.tsx`, 5. minify-prettify — `src/pages/_tools/minify-prettify/index.lazy.tsx`, 6. mock-data-generator — `src/pages/_tools/mock-data-generator/index.lazy.tsx` (+16 more)

### Community 12 - "Findings"
Cohesion: 0.12
Nodes (16): 1. query-params-parser — `src/pages/_tools/query-params-parser/index.lazy.tsx`, 2. regex-library — `src/pages/_tools/regex-library/index.lazy.tsx`, 3. string-converter — `src/pages/_tools/string-converter/index.lazy.tsx`, 4. text-diff-viewer — `src/pages/_tools/text-diff-viewer/index.lazy.tsx`, 5. text-generator — `src/pages/_tools/text-generator/index.lazy.tsx`, 6. timestamp-to-date — `src/pages/_tools/timestamp-to-date/index.lazy.tsx`, 7. url-encoder-decoder — `src/pages/_tools/url-encoder-decoder/index.lazy.tsx`, 8. word-counter — `src/pages/_tools/word-counter/index.lazy.tsx` (+8 more)

### Community 13 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, lint, prepare, preview

### Community 14 - "Findings"
Cohesion: 0.11
Nodes (18): 1. base64-image-preview — `src/pages/_tools/base64-image-preview/index.lazy.tsx`, 2. color-converter — `src/pages/_tools/color-converter/index.lazy.tsx`, 3. csv-viewer — `src/pages/_tools/csv-viewer/index.lazy.tsx`, 4. image-converter — `src/pages/_tools/image-converter/index.lazy.tsx`, 5. image-to-base64 — `src/pages/_tools/image-to-base64/index.lazy.tsx`, 6. javascript-regex-test — `src/pages/_tools/javascript-regex-test/index.lazy.tsx`, 7. json-viewer — `src/pages/_tools/json-viewer/index.lazy.tsx`, 8. jwt-decoder — `src/pages/_tools/jwt-decoder/index.lazy.tsx` (+10 more)

### Community 15 - "Title: Plan — Firebase Hosting, Firestore resume, admin portal"
Cohesion: 0.13
Nodes (14): Approach Summary / Goal, Changes from v1, Context, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, References (+6 more)

### Community 16 - "Title: Plan — Firebase Hosting, Firestore resume, admin portal"
Cohesion: 0.14
Nodes (13): Approach Summary / Goal, Context, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, References, Risks & Assumptions (+5 more)

### Community 17 - "Findings"
Cohesion: 0.14
Nodes (13): 1. Home tool list (src/pages/index.tsx), 2. Route wrappers, 3. Components, 4. Styles, 6. package.json and installed versions, 7. index.html, 8. Resume page, Findings (+5 more)

### Community 19 - "Plan — Tools UI: sidebar + stacked layout"
Cohesion: 0.15
Nodes (12): Context, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Plan — Tools UI: sidebar + stacked layout, References, Risks & Assumptions (+4 more)

### Community 20 - "Coding Conventions"
Cohesion: 0.17
Nodes (11): Coding Conventions, Error Handling, Formatting (Prettier), Imports (ESLint `import/order`), Naming, Project Structure, Route Pattern, State (+3 more)

### Community 21 - "Plan: Modernize UI across all tool pages (except /resume)"
Cohesion: 0.17
Nodes (11): Approach Summary, Files in Scope, Functional Requirements, Modified files, New files, Non-Functional Requirements, Open Questions / Blockers, Plan: Modernize UI across all tool pages (except /resume) (+3 more)

### Community 22 - "R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project"
Cohesion: 0.18
Nodes (10): 1. Versions and modular imports, 2. firebase.json, .firebaserc, 3. firestore.rules (rules_version = '2'), 4. Client sign-up and disabling it, 5. Is the web config safe in client code?, 6. Firestore document limits (single resume document), 7. Deploy commands, Not Found / gaps (+2 more)

### Community 23 - "copyToClipboard"
Cohesion: 0.20
Nodes (9): Reuse, Reuse, Code Spec, Conventions for this spec, Reuse, Spec notes after approval, handleClick(), show() (+1 more)

### Community 24 - "eslint.config.js"
Cohesion: 0.20
Nodes (9): eslint, eslint-config-prettier, @eslint/js, eslint-plugin-import, eslint-plugin-prettier, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals (+1 more)

### Community 25 - "__root.tsx"
Cohesion: 0.29
Nodes (5): Route, Route, Route, FileRoutesById, FileRoutesByPath

### Community 26 - "R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions"
Cohesion: 0.33
Nodes (5): 1. Minimum IAM roles (service account JSON key), 2. Does firebase-tools pick up GOOGLE_APPLICATION_CREDENTIALS from google-github-actions/auth?, 3. Current major versions (as shown on GitHub Releases pages), R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions, Sources

### Community 27 - "ngmthaq20.web.app"
Cohesion: 0.33
Nodes (5): Deploy, Firebase setup (once), GitHub Actions setup, ngmthaq20.web.app, Setup

### Community 28 - "query-params-parser/index.lazy.tsx"
Cohesion: 0.47
Nodes (5): parseParams(), Route, RouteComponent(), toParamArray(), ToolsQueryParamsParserIndexLazyRoute

### Community 29 - "Pipeline run — Firebase resume admin"
Cohesion: 0.40
Nodes (4): Decisions, Pipeline run — Firebase resume admin, Request, Stages

### Community 30 - "Pipeline run — Tools UI: sidebar + stacked layout"
Cohesion: 0.40
Nodes (4): Decisions, Pipeline run — Tools UI: sidebar + stacked layout, Request, Stages

### Community 31 - "vite.config.ts"
Cohesion: 0.50
Nodes (3): @tanstack/router-plugin, vite, @vitejs/plugin-react

## Knowledge Gaps
- **12 isolated node(s):** `@popperjs/core`, `bootstrap`, `@types/node`, `@types/react`, `@types/react-dom` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 340 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ToolPageLayout()` connect `ToolPageLayout` to `mermaid-viewer/index.lazy.tsx`, `ResumeEditor.tsx`, `Findings`, `Findings`, `Plan — Tools UI: sidebar + stacked layout`, `Plan: Modernize UI across all tool pages (except /resume)`, `copyToClipboard`, `query-params-parser/index.lazy.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `ToolPageLayout()` (e.g. with `2. Resume page (`src/pages/resume/index.lazy.tsx`)` and `5. Reusable pieces`) actually correct?**
  _`ToolPageLayout()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@popperjs/core`, `bootstrap`, `@types/node` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ToolPageLayout` be split into smaller, more focused modules?**
  _Cohesion score 0.07784011220196353 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ToolPageLayout` to `package.json`, `index.ts`, `index.tsx`, `mermaid-viewer/index.lazy.tsx`, `ResumeEditor.tsx`, `query-params-parser/index.lazy.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `ToolPanel()` (e.g. with `Approach Summary / Goal` and `Code Spec`) actually correct?**
  _`ToolPanel()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03636363636363636 - nodes in this community are weakly interconnected._
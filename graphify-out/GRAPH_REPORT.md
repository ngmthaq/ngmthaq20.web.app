# Graph Report - ngmthaq20.web.app  (2026-12-19)

## Corpus Check
- 87 files · ~57,826 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 8, .scss 3, .example 1)

## Summary
- 694 nodes · 1228 edges · 48 communities (44 shown, 4 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 138 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6144eb90`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ToolPanel
- routeTree.gen.ts
- package.json
- Title: Plan — Firebase Hosting, Firestore resume, admin portal
- devDependencies
- compilerOptions
- compilerOptions
- dependencies
- index.tsx
- useDebouncedValue
- ResumeEditor.tsx
- Findings
- Findings
- image-crop-resize/index.lazy.tsx
- Findings
- Plan — "My websites" links on the home page (approved v1, hard-coded)
- Title: Plan — Firebase Hosting, Firestore resume, admin portal
- Findings
- tsconfig.json
- ToolPageLayout
- Coding Conventions
- Plan: Modernize UI across all tool pages (except /resume)
- R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project
- Plan — Tools UI: sidebar + stacked layout
- Pipeline run: home page "my websites" links
- md5/index.lazy.tsx
- R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions
- ngmthaq20.web.app
- CopyButton
- Pipeline run — Firebase resume admin
- Pipeline run — Tools UI: sidebar + stacked layout
- mermaid-viewer/index.lazy.tsx
- graphify
- R-02 Background removal libraries (browser-only)
- R-01 — Tool page pattern (registration, layout, file/canvas precedents, helpers, config)
- R-03 Crop library: react-image-crop vs react-easy-crop vs plain canvas
- react
- timestamp-to-date/index.lazy.tsx
- base64-image-preview/index.lazy.tsx
- __root.tsx
- url-encoder-decoder/index.lazy.tsx
- jwt-decoder/index.lazy.tsx
- minify-prettify/index.lazy.tsx
- query-params-parser/index.lazy.tsx
- index.ts
- text-diff-viewer/index.lazy.tsx
- string-converter/index.lazy.tsx
- Pipeline run: image tools (resize / rotate / crop, remove background)

## God Nodes (most connected - your core abstractions)
1. `ToolPageLayout()` - 62 edges
2. `ToolPanel()` - 56 edges
3. `react-bootstrap` - 38 edges
4. `react` - 37 edges
5. `@tanstack/react-router` - 36 edges
6. `CopyButton()` - 34 edges
7. `useDebouncedValue()` - 21 edges
8. `compilerOptions` - 20 edges
9. `compilerOptions` - 18 edges
10. `Plan — Tools UI: sidebar + stacked layout` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Functional Requirements` --references--> `AppShell()`  [INFERRED]
  docs/01-06-2026-16-00-00-modernize-ui-all-tool-pages.md → src/components/AppShell.tsx
- `3. Existing file input / image / canvas / download precedents` --references--> `CopyButton()`  [INFERRED]
  ccs-runs/2026-12-19-image-tools-resize-crop-remove-bg/research/R-01-tool-page-pattern.md → src/components/CopyButton.tsx
- `Shared facts` --references--> `ToolPageLayout()`  [INFERRED]
  ccs-runs/2026-12-18-tools-ui-sidebar-layout/research/R-04-tools-group-c.md → src/components/ToolPageLayout.tsx
- `Risks & Assumptions` --references--> `ToolPageLayout()`  [INFERRED]
  docs/01-06-2026-16-00-00-modernize-ui-all-tool-pages.md → src/components/ToolPageLayout.tsx
- `Changes from v1` --references--> `normalizeResume()`  [INFERRED]
  ccs-runs/2026-12-18-firebase-resume-admin/plan-2.md → src/helpers/resume.ts

## Import Cycles
- None detected.

## Communities (48 total, 4 thin omitted)

### Community 0 - "ToolPanel"
Cohesion: 0.15
Nodes (14): ToolPanel(), ToolPanelProps, Route, RouteComponent(), Route, RouteComponent(), Route, RouteComponent() (+6 more)

### Community 1 - "routeTree.gen.ts"
Cohesion: 0.05
Nodes (36): AdminIndexLazyRouteImport, FileRoutesByFullPath, FileRoutesByTo, IndexRoute, ResumeIndexLazyRoute, ResumeIndexLazyRouteImport, RootRouteChildren, @tanstack/react-router (+28 more)

### Community 2 - "package.json"
Cohesion: 0.06
Nodes (36): lint-staged, name, private, scripts, build, dev, format, lint (+28 more)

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
Cohesion: 0.13
Nodes (15): dependencies, bootstrap, bootstrap-icons, diff, @faker-js/faker, firebase, mermaid, @popperjs/core (+7 more)

### Community 8 - "index.tsx"
Cohesion: 0.07
Nodes (32): 1. Home page structure (`src/pages/index.tsx`), 2. Tool data source, 3. Existing external link pattern, 4. Styling approach, 5. AppShell and sidebar, Findings, Not Found, Open Questions (+24 more)

### Community 9 - "useDebouncedValue"
Cohesion: 0.14
Nodes (15): react-json-view, @uiw/react-markdown-preview, useDebouncedValue(), Route, RouteComponent(), Route, RouteComponent(), Route (+7 more)

### Community 10 - "ResumeEditor.tsx"
Cohesion: 0.05
Nodes (67): Code Spec, Conventions for this spec, Code Spec, Conventions for this spec, 1. Routing, 2. Resume page (`src/pages/resume/index.lazy.tsx`), 3. Env and deploy, 4. Tooling (+59 more)

### Community 11 - "Findings"
Cohesion: 0.10
Nodes (21): 1. markdown-viewer — `src/pages/_tools/markdown-viewer/index.lazy.tsx`, 4. meta-generator — `src/pages/_tools/meta-generator/index.lazy.tsx`, 5. minify-prettify — `src/pages/_tools/minify-prettify/index.lazy.tsx`, 6. mock-data-generator — `src/pages/_tools/mock-data-generator/index.lazy.tsx`, 7. npm-script — `src/pages/_tools/npm-script/index.lazy.tsx`, 8. on-key-down — `src/pages/_tools/on-key-down/index.lazy.tsx`, Findings, Not Found (+13 more)

### Community 12 - "Findings"
Cohesion: 0.13
Nodes (14): 1. query-params-parser — `src/pages/_tools/query-params-parser/index.lazy.tsx`, 2. regex-library — `src/pages/_tools/regex-library/index.lazy.tsx`, 3. string-converter — `src/pages/_tools/string-converter/index.lazy.tsx`, 4. text-diff-viewer — `src/pages/_tools/text-diff-viewer/index.lazy.tsx`, 5. text-generator — `src/pages/_tools/text-generator/index.lazy.tsx`, 7. url-encoder-decoder — `src/pages/_tools/url-encoder-decoder/index.lazy.tsx`, 8. word-counter — `src/pages/_tools/word-counter/index.lazy.tsx`, Findings (+6 more)

### Community 13 - "image-crop-resize/index.lazy.tsx"
Cohesion: 0.07
Nodes (33): Changes, Fix counter, Test Cases, Title: Plan — Image Crop & Resize tool (spec revision), Approach Summary / Goal, Code Spec, Context, Conventions for this spec (+25 more)

### Community 14 - "Findings"
Cohesion: 0.12
Nodes (15): 2. color-converter — `src/pages/_tools/color-converter/index.lazy.tsx`, 3. csv-viewer — `src/pages/_tools/csv-viewer/index.lazy.tsx`, 4. image-converter — `src/pages/_tools/image-converter/index.lazy.tsx`, 5. image-to-base64 — `src/pages/_tools/image-to-base64/index.lazy.tsx`, 6. javascript-regex-test — `src/pages/_tools/javascript-regex-test/index.lazy.tsx`, 7. json-viewer — `src/pages/_tools/json-viewer/index.lazy.tsx`, 8. jwt-decoder — `src/pages/_tools/jwt-decoder/index.lazy.tsx`, Findings (+7 more)

### Community 15 - "Plan — "My websites" links on the home page (approved v1, hard-coded)"
Cohesion: 0.29
Nodes (6): Code Spec (v1), Functional Requirements, Plan — "My websites" links on the home page (approved v1, hard-coded), References, Task List, Test Cases (Skip-Testing)

### Community 16 - "Title: Plan — Firebase Hosting, Firestore resume, admin portal"
Cohesion: 0.13
Nodes (14): Approach Summary / Goal, Changes from v1, Context, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, References (+6 more)

### Community 17 - "Findings"
Cohesion: 0.14
Nodes (13): 1. Home tool list (src/pages/index.tsx), 2. Route wrappers, 3. Components, 4. Styles, 6. package.json and installed versions, 7. index.html, 8. Resume page, Findings (+5 more)

### Community 19 - "ToolPageLayout"
Cohesion: 0.15
Nodes (14): ToolPageLayout(), ToolPageLayoutProps, Route, RouteComponent(), Route, RouteComponent(), Route, RouteComponent() (+6 more)

### Community 20 - "Coding Conventions"
Cohesion: 0.17
Nodes (11): Coding Conventions, Error Handling, Formatting (Prettier), Imports (ESLint `import/order`), Naming, Project Structure, Route Pattern, State (+3 more)

### Community 21 - "Plan: Modernize UI across all tool pages (except /resume)"
Cohesion: 0.17
Nodes (11): Approach Summary, Files in Scope, Functional Requirements, Modified files, New files, Non-Functional Requirements, Open Questions / Blockers, Plan: Modernize UI across all tool pages (except /resume) (+3 more)

### Community 22 - "R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project"
Cohesion: 0.18
Nodes (10): 1. Versions and modular imports, 2. firebase.json, .firebaserc, 3. firestore.rules (rules_version = '2'), 4. Client sign-up and disabling it, 5. Is the web config safe in client code?, 6. Firestore document limits (single resume document), 7. Deploy commands, Not Found / gaps (+2 more)

### Community 23 - "Plan — Tools UI: sidebar + stacked layout"
Cohesion: 0.13
Nodes (14): Code Spec, Context, Conventions for this spec, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Plan — Tools UI: sidebar + stacked layout (+6 more)

### Community 25 - "md5/index.lazy.tsx"
Cohesion: 0.22
Nodes (9): Change, Plan v2 — Tools UI: sidebar + stacked layout (change to v1), Test cases, 2. md5 — `src/pages/_tools/md5/index.lazy.tsx`, md5(), Route, RouteComponent(), toUtf8Bytes() (+1 more)

### Community 26 - "R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions"
Cohesion: 0.33
Nodes (5): 1. Minimum IAM roles (service account JSON key), 2. Does firebase-tools pick up GOOGLE_APPLICATION_CREDENTIALS from google-github-actions/auth?, 3. Current major versions (as shown on GitHub Releases pages), R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions, Sources

### Community 27 - "ngmthaq20.web.app"
Cohesion: 0.33
Nodes (5): Deploy, Firebase setup (once), GitHub Actions setup, ngmthaq20.web.app, Setup

### Community 28 - "CopyButton"
Cohesion: 0.17
Nodes (14): Reuse, Reuse, Approach Summary / Goal, Reuse, Spec notes after approval, CopyButton(), handleClick(), show() (+6 more)

### Community 29 - "Pipeline run — Firebase resume admin"
Cohesion: 0.40
Nodes (4): Decisions, Pipeline run — Firebase resume admin, Request, Stages

### Community 30 - "Pipeline run — Tools UI: sidebar + stacked layout"
Cohesion: 0.40
Nodes (4): Decisions, Pipeline run — Tools UI: sidebar + stacked layout, Request, Stages

### Community 31 - "mermaid-viewer/index.lazy.tsx"
Cohesion: 0.31
Nodes (7): 3. mermaid-viewer — `src/pages/_tools/mermaid-viewer/index.lazy.tsx`, mermaid, Code(), randomid(), Route, RouteComponent(), ToolsMermaidViewerIndexLazyRoute

### Community 33 - "R-02 Background removal libraries (browser-only)"
Cohesion: 0.22
Nodes (8): 1. @imgly/background-removal, 2. @huggingface/transformers (transformers.js v3/v4), 3. @mediapipe/tasks-vision (MediaPipe Image Segmenter), Not Found, R-02 Background removal libraries (browser-only), Ranking for this use case (free personal site, any image type, simple setup), Sources, Summary table

### Community 34 - "R-01 — Tool page pattern (registration, layout, file/canvas precedents, helpers, config)"
Cohesion: 0.25
Nodes (7): 2. Typical tool page outline, 3. Existing file input / image / canvas / download precedents, 5. package.json, 6. vite.config.ts and hosting headers, Not Found / notes, R-01 — Tool page pattern (registration, layout, file/canvas precedents, helpers, config), Sources

### Community 35 - "R-03 Crop library: react-image-crop vs react-easy-crop vs plain canvas"
Cohesion: 0.25
Nodes (7): 1. react-image-crop, 2. react-easy-crop, 3. Plain canvas (no library), 4. Exporting from canvas, R-03 Crop library: react-image-crop vs react-easy-crop vs plain canvas, Recommendation, Sources

### Community 36 - "react"
Cohesion: 0.32
Nodes (4): bootstrap-icons, react, react-dom, App()

### Community 37 - "timestamp-to-date/index.lazy.tsx"
Cohesion: 0.33
Nodes (6): 6. timestamp-to-date — `src/pages/_tools/timestamp-to-date/index.lazy.tsx`, ConvertResult, convertTimestamp(), Route, RouteComponent(), ToolsTimestampToDateIndexLazyRoute

### Community 38 - "base64-image-preview/index.lazy.tsx"
Cohesion: 0.43
Nodes (6): 1. base64-image-preview — `src/pages/_tools/base64-image-preview/index.lazy.tsx`, detectImageMimeFromBase64(), normalizeInputToDataUrl(), Route, RouteComponent(), ToolsBase64ImagePreviewIndexLazyRoute

### Community 39 - "__root.tsx"
Cohesion: 0.29
Nodes (5): Route, Route, Route, FileRoutesById, FileRoutesByPath

### Community 40 - "url-encoder-decoder/index.lazy.tsx"
Cohesion: 0.33
Nodes (6): Mode, processInput(), ProcessResult, Route, RouteComponent(), ToolsUrlEncoderDecoderIndexLazyRoute

### Community 41 - "jwt-decoder/index.lazy.tsx"
Cohesion: 0.47
Nodes (5): base64UrlDecode(), decodeJwt(), Route, RouteComponent(), ToolsJwtDecoderIndexLazyRoute

### Community 42 - "minify-prettify/index.lazy.tsx"
Cohesion: 0.40
Nodes (5): Mode, Route, RouteComponent(), transform(), ToolsMinifyPrettifyIndexLazyRoute

### Community 43 - "query-params-parser/index.lazy.tsx"
Cohesion: 0.47
Nodes (5): parseParams(), Route, RouteComponent(), toParamArray(), ToolsQueryParamsParserIndexLazyRoute

### Community 44 - "index.ts"
Cohesion: 0.33
Nodes (5): hashHistory, Register, router, @tanstack/react-router, routeTree

### Community 45 - "text-diff-viewer/index.lazy.tsx"
Cohesion: 0.40
Nodes (4): diff, Route, RouteComponent(), ToolsTextDiffViewerIndexLazyRoute

### Community 46 - "string-converter/index.lazy.tsx"
Cohesion: 0.50
Nodes (4): convertString(), Route, RouteComponent(), ToolsStringConverterIndexLazyRoute

## Knowledge Gaps
- **12 isolated node(s):** `@popperjs/core`, `bootstrap`, `@types/node`, `@types/react`, `@types/react-dom` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 405 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ToolPageLayout()` connect `ToolPageLayout` to `ToolPanel`, `useDebouncedValue`, `ResumeEditor.tsx`, `Findings`, `Findings`, `image-crop-resize/index.lazy.tsx`, `Plan: Modernize UI across all tool pages (except /resume)`, `Plan — Tools UI: sidebar + stacked layout`, `md5/index.lazy.tsx`, `CopyButton`, `mermaid-viewer/index.lazy.tsx`, `R-01 — Tool page pattern (registration, layout, file/canvas precedents, helpers, config)`, `timestamp-to-date/index.lazy.tsx`, `base64-image-preview/index.lazy.tsx`, `url-encoder-decoder/index.lazy.tsx`, `jwt-decoder/index.lazy.tsx`, `minify-prettify/index.lazy.tsx`, `query-params-parser/index.lazy.tsx`, `text-diff-viewer/index.lazy.tsx`, `string-converter/index.lazy.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `ToolPageLayout()` (e.g. with `2. Resume page (`src/pages/resume/index.lazy.tsx`)` and `5. Reusable pieces`) actually correct?**
  _`ToolPageLayout()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@popperjs/core`, `bootstrap`, `@types/node` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ToolPanel`, `package.json`, `index.tsx`, `useDebouncedValue`, `ResumeEditor.tsx`, `Findings`, `image-crop-resize/index.lazy.tsx`, `ToolPageLayout`, `md5/index.lazy.tsx`, `CopyButton`, `mermaid-viewer/index.lazy.tsx`, `timestamp-to-date/index.lazy.tsx`, `base64-image-preview/index.lazy.tsx`, `url-encoder-decoder/index.lazy.tsx`, `jwt-decoder/index.lazy.tsx`, `minify-prettify/index.lazy.tsx`, `query-params-parser/index.lazy.tsx`, `text-diff-viewer/index.lazy.tsx`, `string-converter/index.lazy.tsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `ToolPanel()` (e.g. with `Approach Summary / Goal` and `Code Spec`) actually correct?**
  _`ToolPanel()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._
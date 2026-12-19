# R-01 — Tool page pattern (registration, layout, file/canvas precedents, helpers, config)

Status: complete
Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-19-image-tools-resize-crop-remove-bg/research/R-01-tool-page-pattern.md
Method: graphify query first (graph.json exists), then raw reads of the lines it located. Read-only.

## 1. Where a tool is registered

Single source of truth: `src/helpers/tools.ts`. Sidebar and home page both read from it. No other tool list exists.

- `src/helpers/tools.ts:3-8` — `ToolCategory` union:
  - `'Formatters & Viewers' | 'Encoders & Decoders' | 'Converters' | 'Generators' | 'Text & Regex'`
- `src/helpers/tools.ts:10-15` — `ToolItem` shape:
  ```ts
  type ToolItem = { name: string; path: FileRouteTypes['to']; icon: string; category: ToolCategory };
  ```
  - `path` is typed from the generated route tree (`FileRouteTypes` from `src/router/routeTree.gen.ts`). A new path only type-checks after its route file exists and the router plugin regenerates the tree. (The plugin regenerates on dev/build per `vite.config.ts`; I did not run it.)
  - `category` is required. No `group`, no `description`.
- `src/helpers/tools.ts:17-23` — `TOOL_CATEGORIES: ToolCategory[]` (display order, the 5 categories above).
- `src/helpers/tools.ts:25-134` — `TOOLS: ToolItem[]` array. Entries are grouped by category with blank lines. Example entry (`:76-81`):
  ```ts
  {
    name: 'Image to Base64',
    path: '/image-to-base64',
    icon: 'bi-image-fill',
    category: 'Encoders & Decoders',
  },
  ```
- Image-related existing entries:
  - `:70-75` Base64 Image Preview (`/base64-image-preview`, `bi-eye`, Encoders & Decoders)
  - `:76-81` Image to Base64 (`/image-to-base64`, `bi-image-fill`, Encoders & Decoders)
  - `:103` Image Converter (`/image-converter`, `bi-image`, Converters) — single-line entry
- Category membership today:
  - Formatters & Viewers: JSON Viewer, Markdown Viewer, Mermaid Viewer, CSV Viewer, Minify / Prettify, Text Diff Viewer (`:26-56`)
  - Encoders & Decoders: JWT Decoder, URL Encoder/Decoder, Base64 Image Preview, Image to Base64, MD5, Query Params Parser (`:58-88`)
  - Converters: String Converter, Timestamp to Date, Color Converter, Image Converter (`:90-103`)
  - Generators: Text Generator, Mock Data Generator, Meta Generator, NPM Script Generator (`:105-118`)
  - Text & Regex: Word Counter, JavaScript Regex Test, Regex Library, On Key Down (`:120-133`)

Consumers of `TOOLS` / `TOOL_CATEGORIES` (no edit needed if you only append to `TOOLS`):
- `src/pages/index.tsx:5` imports both. `:18-37` renders one `<section>` per category with a card per tool (`<i className={`bi ${tool.icon}`}>`, `<Link to={tool.path}>`). Home page is `src/pages/index.tsx:12-64`.
- `src/components/ToolSidebar.tsx:5` imports both. `:17` filters by `tool.name` for the search box (Ctrl+K). `:64-86` renders the grouped sidebar nav (category header, then `Link` per tool with `activeProps={{ className: 'active' }}`, `onClick={onNavigate}`).

Sidebar host: `src/components/AppShell.tsx`
- `:9-61` `AppShell({ children })`: Navbar with brand + "My Resume" link (`:16-39`), a `react-bootstrap` `Offcanvas` (`:43-55`, `responsive='lg'`) containing `<ToolSidebar onNavigate={close} onRequestOpen={open} />`, and `<main>{children}</main>` (`:57`).

Route wrapper for tool pages: `src/pages/_tools/route.tsx`
- `:5` `createFileRoute('/_tools')`; `:9-15` renders `<AppShell><Outlet /></AppShell>`. All `/_tools/*` pages get the sidebar automatically. A new tool file under `src/pages/_tools/<slug>/` needs no shell wiring.

(Separate, non-tool: `src/helpers/websites.ts` `MY_WEBSITES` is only for the home page "My websites" section, `src/pages/index.tsx:39-61`. Not a tool list.)

## 2. Typical tool page outline

Reference pages: `src/pages/_tools/image-to-base64/index.lazy.tsx` (97 lines), `src/pages/_tools/image-converter/index.lazy.tsx` (109 lines).

File layout: `src/pages/_tools/<slug>/index.lazy.tsx`. Route folder name = tool slug = `path` in `tools.ts`.

Outline (from `image-to-base64/index.lazy.tsx`):
- `:1` `import { createLazyFileRoute } from '@tanstack/react-router';`
- `:2` `import { useState } from 'react';`
- `:3` `import { Alert, Button, Form } from 'react-bootstrap';`
- `:5-7` imports from `'../../../components/'`: `CopyButton`, `ToolPageLayout`, `ToolPanel`
- `:9-11` `export const Route = createLazyFileRoute('/_tools/image-to-base64/')({ component: RouteComponent });`
  - Lazy route (`autoCodeSplitting: true` in `vite.config.ts`). Route id string must match the tool path with trailing slash, e.g. `'/_tools/image-converter/'`.
- `:13` `function RouteComponent() { ... }` — local `useState` hooks for input and output, handlers, then JSX.
- `:57` `<ToolPageLayout title='Image to Base64' icon='bi-image-fill'>`
  - Props (`src/components/ToolPageLayout.tsx:3-8`): `title: string; icon: string; actions?: React.ReactNode; children: React.ReactNode;`
  - Renders `<Container fluid className='py-3 px-3 px-lg-4'>`, header row with icon, `<h1 className='h5'>`, and `actions` slot on the right (`:10-20`).
- Body = one or more `ToolPanel` cards (`src/components/ToolPanel.tsx:3-9` props: `title`, `icon?`, `actions?`, `children`, `bodyClassName?`; renders a `Card` with a header and an `actions` slot, `:11-21`).
  - Input panel: `title='Upload Image' icon='bi-upload'`, action = primary `<Button size='sm'>` (`:58-66`).
  - Input control: `<Form.Control type='file' accept='image/*' onChange=... className='mb-2' />` (`:68`), plus helper text, `Alert variant='danger'` for errors (`:67`).
  - Preview: `<img className='img-fluid' style={{ maxHeight: '20vh' }} />` (`:73-77`).
  - Output panels: `title='Data URL' icon='bi-code' actions={<CopyButton text={...} />}` with a readonly `<Form.Control as='textarea' rows={6} className='tool-editor' readOnly />` (`:80-86`). Second output panel likewise (`:88-94`).
- Empty state text pattern: `<div className='text-muted'>No result yet. ...</div>`.

Layout rule of thumb: input panel first (with the action button in the header), then result panels stacked below. Text tools use `className='tool-editor'` textareas; the CSS class lives in the styles folder (not read).

Image Converter (`image-converter/index.lazy.tsx`) uses the same skeleton with: an "Upload & Options" panel with a `Form.Select` (format) and `Form.Range` (quality) (`:64-88`), and a "Result" panel with the image and a download link (`:91-106`).

## 3. Existing file input / image / canvas / download precedents

Grep (after graph query) for `canvas|createObjectURL|toBlob|download=|getContext|FileReader|readAsDataURL` in `src/`. Only these hits:

| Path | Pattern |
|---|---|
| `src/pages/_tools/image-to-base64/index.lazy.tsx:68` | `<Form.Control type='file' accept='image/*'>` input; `e.target.files[0]` read at `:23` |
| `src/pages/_tools/image-to-base64/index.lazy.tsx:40-53` | `FileReader` + `readAsDataURL(file)`; `onload` gets data URL, split on `,` for raw base64 (`:49-50`); MIME guard `file.type.startsWith('image/')` (`:35`) |
| `src/pages/_tools/image-to-base64/index.lazy.tsx:80-94` | Output via `CopyButton` (`src/components/CopyButton.tsx:9`, `CopyButton({ text, label = 'Copy' })`) |
| `src/pages/_tools/image-converter/index.lazy.tsx:60` | `<Form.Control type='file' accept='image/*'>` input |
| `src/pages/_tools/image-converter/index.lazy.tsx:26-47` | Canvas pipeline: `new Image()`, `img.src = URL.createObjectURL(file)` (`:46`), `img.onload` draws to `document.createElement('canvas')` (`:29`), `getContext('2d')` (`:30`), `ctx.drawImage(img,0,0)` (`:34`), `canvas.toBlob(cb, format, quality)` (`:35-44`), then `URL.createObjectURL(blob)` (`:38`) |
| `src/pages/_tools/image-converter/index.lazy.tsx:94-101` | Download: `<img src={convertedUrl}>` + `<a href={convertedUrl} download={`converted.${format.split('/')[1]}`} className='btn btn-primary'>Download</a>` |

Observations for the new tools:
- Canvas size is set to the source `img.width/height` (`:32-33`). Resize/crop will need a different draw call (`drawImage` with source/dest rects).
- Object URLs are created and never revoked (`image-converter :38`, `:46`). A new page should call `URL.revokeObjectURL` on replace/unmount.
- No `Worker`, no `wasm`, no `new URL(...)`/`import.meta` asset imports found in `src/pages`, `src/components`, `src/main.tsx`.
- Background removal needs a model/WASM library or an external API. None exists in the repo today (see section 5 and 6).

Other tools (not image): `src/pages/_tools/base64-image-preview/index.lazy.tsx` is a text-to-image preview (no `type='file'`). `src/pages/_tools/csv-viewer/index.lazy.tsx` and `src/pages/_tools/json-viewer/index.lazy.tsx` are the only other tools with a non-text input I saw from the graph, but not verified by grep for `type='file'` beyond the two hits above.

## 4. Helpers and hooks

`src/helpers/`:
- `copy.ts:1` `copyToClipboard(text: string): Promise<void>` — `navigator.clipboard.writeText`.
- `firebase.ts:5-15` — `app` (initializeApp), `db` (Firestore), `auth` (Auth). Not used by tools.
- `resume.ts` — resume types (`ResumeInfo` etc.), `emptyResume()` (`:69`), `normalizeResume(raw)` (`:87`), `yearsOfExperience(info)` (`:130`), `fillYears(text, info)` (`:139`), `getResume()` (`:143`), `saveResume(info)` (`:148`). Resume feature only.
- `tools.ts` — tool registry (section 1).
- `websites.ts:1-7` — `WebsiteItem` type and `MY_WEBSITES` (home page links).

`src/hooks/`:
- `useDebouncedValue.ts:3` `useDebouncedValue<T>(value: T, delayMs: number): T` — debounces via `setTimeout` in an effect.

Components used by tools (not helpers, but the shared UI): `src/components/ToolPageLayout.tsx`, `src/components/ToolPanel.tsx`, `src/components/CopyButton.tsx` (`:9`), `src/components/AppShell.tsx`, `src/components/ToolSidebar.tsx`.

## 5. package.json

Path: `/Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/package.json`. `"type": "module"`.

Scripts (`:6-13`):
- `dev`: `vite --host`
- `build`: `tsc -b && vite build`
- `lint`: `eslint . --fix`
- `format`: `prettier --write .`
- `preview`: `vite preview --host`
- `prepare`: `husky`

dependencies (`:19-33`):
- `@faker-js/faker` ^10.1.0
- `@popperjs/core` ^2.11.8
- `@tanstack/react-router` ^1.141.6
- `@uiw/react-markdown-preview` ^5.1.5
- `bootstrap` ^5.3.8
- `bootstrap-icons` ^1.13.1
- `diff` ^8.0.2
- `firebase` ^13.5.1
- `mermaid` ^11.12.2
- `react` ^19.2.0
- `react-bootstrap` ^2.10.10
- `react-dom` ^19.2.0
- `react-json-view` ^1.21.3

devDependencies (`:34-57`), relevant ones:
- `@tanstack/router-plugin` ^1.141.7
- `@vitejs/plugin-react` ^5.1.1
- `babel-plugin-react-compiler` ^1.0.0
- `vite` ^7.2.4
- `typescript` ~5.9.3
- `sass` ^1.97.0
- `eslint` ^9.39.1 (plus `eslint-plugin-react-hooks` ^7.0.1, `eslint-plugin-react-refresh`, `eslint-plugin-prettier`, `typescript-eslint` ^8.46.4)
- `prettier` ^3.7.4, `husky` ^9.1.7, `lint-staged` ^16.2.7, `firebase-tools` ^16.0.1
- `@types/react` ^19.2.5, `@types/react-dom` ^19.2.3, `@types/node` ^24.10.1, `globals` ^16.5.0

No image-processing library (no canvas lib, no `@imgly/background-removal`, no `@huggingface/transformers`, no `onnxruntime`, no `pica`, no `cropperjs`, no `react-image-crop`). Adding one would be a new dependency.

## 6. vite.config.ts and hosting headers

`/Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/vite.config.ts` (29 lines):
- Plugins:
  - `tanstackRouter({ target: 'react', autoCodeSplitting: true, routesDirectory: './src/pages', generatedRouteTree: './src/router/routeTree.gen.ts', routeFileIgnorePrefix: '-', quoteStyle: 'single' })` (`:8-15`). `routeFileIgnorePrefix: '-'` means files/folders starting with `-` are not routes (e.g. `-components`).
  - `react({ babel: { plugins: [['babel-plugin-react-compiler']] } })` (`:16-20`). React Compiler is on.
- `css.preprocessorOptions.scss.silenceDeprecations` (`:22-28`). Sass is used.
- No `worker` config, no `optimizeDeps`, no `server.headers`, no wasm plugin, no `build.target` override. No COOP/COEP headers anywhere in the repo.

`firebase.json` (`/Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/firebase.json`, 22 lines):
- `hosting.public: "dist"`, rewrite `** -> /index.html` (`:6`).
- Headers (`:7-16`): `/assets/**` with `Cache-Control: public, max-age=31536000, immutable`; `/index.html` with `no-cache`.
- No COOP/COEP, no `Cross-Origin-*`, no CSP headers.
- `firestore` rules/indexes configured (`:18-21`).

Implication: a WASM-based background remover (e.g. onnxruntime-web / imgly style) that needs `SharedArrayBuffer` would need COOP/COEP, which are not set. Single-threaded WASM works without them. Model files would be fetched from a CDN or bundled as assets; no CSP restricts this (none set).

## Not Found / notes
- No `src/lib` or `src/utils` folder.
- No `public/` image tools; `public/` contains only `favicon.png` and `qr-code.png`.
- `docs/` and `ccs-runs/` contain older plan notes that reference the tool UI (e.g. `ccs-runs/2026-12-18-tools-ui-sidebar-layout/plan.md`). Not read in full.
- `.claude/references/PROJECT_OVERVIEW.md` and `CODING_CONVENTIONS.md` were not read by this run (not requested for these six questions).
- I did not run `tsc`, `vite`, or `graphify update`. Read-only run.

## Sources
- Repo files only (listed above with path:line). No web sources used.

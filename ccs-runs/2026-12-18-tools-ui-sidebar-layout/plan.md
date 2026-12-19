# Plan — Tools UI: sidebar + stacked layout

- Classification: feature
- Description: Put a searchable tool sidebar in the shell, change `ToolPageLayout` to a slim header, and rebuild all 24 tool pages as stacked Input → Output panels that update live where the work is cheap.
- Approval: user approved on 2026-12-19 ("yes"). Browser runner allowed to open Chrome on localhost (same "yes").

---

## Context

- Every tool page has a big centered title block and a "Back to Home" button, then input and output side by side in fixed 450–650px cards (R-02, R-03, R-04).
- You can't switch tools without going back to Home first, and the home list has no groups and no search (R-01).
- Most text tools need a button click even though the work is instant (R-02, R-03, R-04).

## Approach Summary / Goal

- One tool list, `src/helpers/tools.ts`, feeds both the sidebar and the home page.
- `AppShell` becomes: slim top bar, then a sidebar (search, grouped links, donate and © at the bottom) next to the main area. Below `lg` (992px) the sidebar becomes an off-canvas drawer opened from a ☰ button.
- Shared parts for every tool: `ToolPageLayout` (slim header), `ToolPanel` (a card with a small header for title and actions), `CopyButton` (shows "Copied" in place of `alert()`) and `useDebouncedValue`.
- Each tool stacks its panels top to bottom (options → input → output). Cheap tools update live, with a 300ms debounce when parsing or rendering costs more. Heavy or random tools keep their button.

## Functional Requirements

- FR-1: A sidebar on every tool page and the home page lists the 24 tools in 5 groups and highlights the current tool.
- FR-2: Sidebar search filters by name, case-insensitive. Ctrl/⌘+K focuses the search. Enter opens the first match.
- FR-3: Below 992px the sidebar is a drawer. Picking a tool closes it.
- FR-4: Each tool page has a slim header (icon, title, optional actions) and no "Back to Home" button.
- FR-5: On every tool page, input sits above output at every screen width. No fixed-height px boxes.
- FR-6: These tools update live with no button: base64-image-preview, csv-viewer, javascript-regex-test, json-viewer, jwt-decoder, markdown-viewer, md5, mermaid-viewer, meta-generator, minify-prettify, query-params-parser, string-converter, text-diff-viewer, timestamp-to-date, url-encoder-decoder. These already update live and stay that way: color-converter, npm-script, on-key-down, word-counter.
- FR-7: These keep their button: image-converter, image-to-base64, mock-data-generator, text-generator.
- FR-8: Copy buttons show "Copied" for 1.5s. No `alert()`.
- FR-9: The home page shows the tools grouped by category, using the same list as the sidebar.

## Non-Functional Requirements

- No new npm packages. Use react-bootstrap `Offcanvas responsive='lg'` (react-bootstrap 2.10.10, R-01).
- Debounce: 300ms. Mermaid: 500ms.
- `/resume` stays as is, with no shell (R-01).

## Files in Scope

- New: `src/helpers/tools.ts`, `src/helpers/useDebouncedValue.ts`, `src/components/ToolSidebar.tsx`, `src/components/ToolPanel.tsx`, `src/components/CopyButton.tsx`
- Change: `src/components/AppShell.tsx`, `src/components/ToolPageLayout.tsx`, `src/helpers/copy.ts`, `src/styles/index.scss`, `src/pages/index.tsx`, all 24 `src/pages/_tools/*/index.lazy.tsx`

## Code Spec

- Spec version: v1

| ID | File | Action | Signature / Shape | Data Flow | Error Handling |
| -- | ---- | ------ | ----------------- | --------- | -------------- |
| CS-01 | `src/helpers/tools.ts` | create | `type ToolCategory = 'Formatters & Viewers' \| 'Encoders & Decoders' \| 'Converters' \| 'Generators' \| 'Text & Regex'`; `type ToolItem = { name: string; path: FileRouteTypes['to']; icon: string; category: ToolCategory }`; `export const TOOL_CATEGORIES: ToolCategory[]` (in that order); `export const TOOLS: ToolItem[]` (24 items). Groups: **Formatters & Viewers**: JSON Viewer, Markdown Viewer, Mermaid Viewer, CSV Viewer, Minify / Prettify, Text Diff Viewer · **Encoders & Decoders**: JWT Decoder, URL Encoder/Decoder, Base64 Image Preview, Image to Base64, MD5, Query Params Parser · **Converters**: String Converter, Timestamp to Date, Color Converter, Image Converter · **Generators**: Text Generator, Mock Data Generator, Meta Generator, NPM Script Generator · **Text & Regex**: Word Counter, JavaScript Regex Test, Regex Library, On Key Down | Paths and icons are copied from the home list `src/pages/index.tsx:14-37` (R-01). "My Resume" is left out. "Minify / Prettify Tool" becomes "Minify / Prettify" and "Image → Base64" becomes "Image to Base64" to match the page titles. | none |
| CS-02 | `src/helpers/useDebouncedValue.ts` | create | `export function useDebouncedValue<T>(value: T, delayMs: number): T` | `useState` + `useEffect` with `setTimeout`, cleared on change and on unmount | none |
| CS-03 | `src/helpers/copy.ts` | modify | `export function copyToClipboard(text: string): Promise<void>` | returns `navigator.clipboard.writeText(text)`. The `alert` is removed (R-04). | the caller handles a rejected promise |
| CS-04 | `src/components/CopyButton.tsx` | create | `CopyButton({ text, label = 'Copy' }: { text: string; label?: string })` | `Button variant='outline-secondary' size='sm'` with `bi-clipboard` and the label. On click → `copyToClipboard` → for 1.5s shows `bi-check2` "Copied", or "Copy failed" on reject. Disabled when `text` is empty. The timer is cleared on unmount. | reject → "Copy failed" |
| CS-05 | `src/components/ToolPanel.tsx` | create | `ToolPanel({ title, icon, actions, children, bodyClassName }: { title: string; icon?: string; actions?: React.ReactNode; children: React.ReactNode; bodyClassName?: string })` | `Card className='mb-3 shadow-sm border-0 rounded-3'` → `Card.Header className='bg-body d-flex align-items-center gap-2 py-2'` holding an optional `bi` icon in `text-primary`, `<span className='small fw-semibold text-uppercase text-muted'>{title}</span>` and `<div className='ms-auto d-flex gap-2'>{actions}</div>` → `Card.Body className={bodyClassName}` | none |
| CS-06 | `src/components/ToolPageLayout.tsx` | modify | `ToolPageLayout({ title, icon, actions, children }: { title: string; icon: string; actions?: React.ReactNode; children: React.ReactNode })`. The `fluid` prop is removed (no page uses it, R-01). | `Container fluid className='py-3 px-3 px-lg-4'` → header `div.d-flex.align-items-center.gap-2.border-bottom.pb-2.mb-3`: `<i className={\`bi ${icon} fs-4 text-primary\`}/>`, `<h1 className='h5 mb-0 fw-semibold'>`, `ms-auto` actions → children. No Back link, no display icon. | none |
| CS-07 | `src/components/ToolSidebar.tsx` | create | `ToolSidebar({ onNavigate, onRequestOpen }: { onNavigate?: () => void; onRequestOpen?: () => void })` | State `query`. `filtered = TOOLS.filter(name includes query, case-insensitive)`. Layout: a sticky search `Form.Control size='sm' type='search' placeholder='Search tools (Ctrl+K)'`, then for each `TOOL_CATEGORIES` entry that has matches, a small uppercase heading and `Link` rows (`d-flex gap-2 px-2 py-1 rounded small text-body text-decoration-none`, `activeProps={{ className: 'active' }}`, plus `onClick={onNavigate}`). Enter in the search → `navigate({ to: filtered[0].path })`, then clear the query and call `onNavigate`. A window `keydown` listener: (Ctrl or Meta) + `k` → `preventDefault`, call `onRequestOpen`, focus the input. It is removed on unmount. The footer (Donate QR button + ©) moves here from AppShell, with the same outside-click logic (`AppShell.tsx:8-19, 43-84`, R-01). | no match → `small text-muted px-2`: "No tools found" |
| CS-08 | `src/components/AppShell.tsx` | modify | `AppShell({ children })` (same props) | `div.d-flex.flex-column.vh-100` → `Navbar` (as today, plus a `d-lg-none` `bi-list` button that sets `showNav`) → `div.d-flex.flex-grow-1.overflow-hidden` → `<Offcanvas show={showNav} onHide={close} responsive='lg' className='tool-sidebar border-end'>` with `Offcanvas.Header closeButton` (title "Tools", shown only below lg) and a `Offcanvas.Body className='p-0 d-flex flex-column'` holding `<ToolSidebar onNavigate={close} onRequestOpen={open}/>` → `<main className='flex-grow-1 overflow-auto'>{children}</main>`. The old footer is removed (moved into CS-07). | none |
| CS-09 | `src/styles/index.scss` | modify | add `.tool-sidebar` (`@include media-breakpoint-up(lg) { width: 260px; flex-shrink: 0; }`, link `.active` → `background: rgba($primary, .1); color: $primary; font-weight: 600`, hover → `$light` background), `.tool-editor` (monospace, `font-size: .875rem`, `resize: vertical`, `min-height: 10rem`), `.tool-output` (`max-height: 60vh; overflow: auto`) | `index.scss` must `@use` / `@import` the variables and Bootstrap mixins if it doesn't already. The developer checks how `custom-bootstrap.scss` imports them (R-01). | none |
| CS-10 | `src/pages/index.tsx` | modify | `RouteComponent` | Home keeps its AppShell wrapper (R-01 §2), which now holds the sidebar. Content: header "All tools", then per `TOOL_CATEGORIES` a `h2.h6.text-uppercase.text-muted` and the current card grid (`.tool-card`) from `TOOLS`. The inline array and the "My Resume" card are removed (Resume stays in the navbar). | none |
| CS-11 | all 24 tool pages | modify | Same **pattern** for each: `RouteComponent` uses `ToolPageLayout` + `ToolPanel`s stacked, with no `Row lg={2}`. Options (selects, radios, checkboxes, numbers) sit in a `d-flex flex-wrap gap-3 align-items-end mb-3` bar inside the Input panel. Code-like textareas use `className='tool-editor'` with `rows` 8–10. Output containers use `tool-output`. Every fixed `height`/`minHeight` px style listed in R-02/R-03/R-04 is removed. Copy icon buttons become `<CopyButton text=…/>` in the panel's `actions`. Primary buttons that are kept move into the Input panel's `actions` (`size='sm'`). | see per-tool rows CS-12…CS-35 | see per-tool rows |

Per-tool changes (state and logic stay the same unless stated; R-02 = group A, R-03 = group B, R-04 = group C):

| ID | Tool | Panels | Live / trigger change | Errors |
| -- | ---- | ------ | --------------------- | ------ |
| CS-12 | base64-image-preview | Input, Preview | live: debounced 300ms input → `normalizeInputToDataUrl` in `useMemo`. The Preview button is removed. | the Alert stays in Preview. Empty input → placeholder, no error. |
| CS-13 | color-converter | Input (HEX, RGB, HSL groups in `Row xs=1 md=3`), Output (swatch height 120px + 3 values with CopyButton) | already live | unchanged |
| CS-14 | csv-viewer | Input, Table (`tool-output`) | live: debounced 300ms → `parseCSV` in `useMemo`. The Parse button is removed. | empty → placeholder |
| CS-15 | image-converter | Input (file, format, quality; **Convert** in actions), Result (image + Download) | button stays | unchanged |
| CS-16 | image-to-base64 | Input (file + preview; **Convert to Base64** in actions), Data URL (CopyButton), Raw Base64 (CopyButton) | button stays | the Alert moves to the top of the Input panel (unchanged text) |
| CS-17 | javascript-regex-test | Pattern (regex + g/i/m inline + generated `/…/flags`), Test string, Matches | live: debounced 300ms on regex, flags and testString → matches in `useMemo`. Test Regex is removed. | bad pattern → Alert with the RegExp message in Matches. Empty regex → "Enter a pattern". |
| CS-18 | json-viewer | Input, Tree (`tool-output`) | live, parse on debounced 300ms input | unchanged Alert in Tree |
| CS-19 | jwt-decoder | Token, Header (CopyButton), Payload (CopyButton), Signature (CopyButton) | live: decode in `useMemo` from the token. Decode is removed. | empty → placeholder. Bad token → Alert in Header with the current message ("Invalid JWT format", …) |
| CS-20 | markdown-viewer | Input, Preview (`tool-output`) | live, preview from debounced 300ms | none |
| CS-21 | md5 | Input, MD5 hex (CopyButton) | live: `md5(debounced)` in `useMemo`. Empty → empty result. The button is removed. | none |
| CS-22 | mermaid-viewer | Input, Preview | live, preview from debounced **500ms** | unchanged |
| CS-23 | meta-generator | Fields (`Row xs=1 md=2` grid of the 6 fields), Meta tags (CopyButton) | live: output in `useMemo`. Generate is removed. | none |
| CS-24 | minify-prettify | Input (type select + `ButtonGroup` Minify / Prettify toggle, default Prettify), Output (CopyButton) | live: debounced 300ms → result in `useMemo`. The two buttons become the mode toggle. | JSON error → Alert in Output, and the output is cleared (no stale result) |
| CS-25 | mock-data-generator | Schema (Add Field, records number; **Generate JSON** in actions), Output (`tool-output`, CopyButton new) | button stays | none (unchanged) |
| CS-26 | npm-script | Input package.json, Commands (6 blocks in `Row xs=1 md=2`, each with label + CopyButton + readonly textarea rows 2) | already live | unchanged Alert |
| CS-27 | on-key-down | Press keys here, Event | already live | none |
| CS-28 | query-params-parser | URL input, Params table | live: parse in `useMemo`. Parse is removed. | unchanged empty text |
| CS-29 | regex-library | one list panel: each pattern a row with name, description, `<code>` + CopyButton (new) | static | none |
| CS-30 | string-converter | Input (conversion select in options bar), Output (CopyButton) | live: output in `useMemo` from input + conversion. Convert is removed. | none |
| CS-31 | text-diff-viewer | Original, Modified (stacked, rows 6), Diff (`tool-output`) | live: debounced 300ms of both → `diffWords` in `useMemo`. Compare is removed. | none |
| CS-32 | text-generator | Options (type, count, unit; **Generate** in actions), Output (CopyButton) | button stays (random output) | none |
| CS-33 | timestamp-to-date | Input (timestamp, unit, timezone in one options bar), Result | live: result in `useMemo`. Convert is removed. | empty → placeholder, no error. Invalid → same Alert texts |
| CS-34 | url-encoder-decoder | Input (`ButtonGroup` Encode / Decode toggle), Output (CopyButton) | live: output in `useMemo`. The process button is removed. | throw → `Alert variant='danger'`: "Invalid input" (today it writes "Error: Invalid input" into the output box) |
| CS-35 | word-counter | Input, Stats (6 stat tiles in `Row xs=2 md=3 xl=6`, value `fs-4 fw-semibold`, label `small text-muted`) | already live | none |

### Conventions for this spec

- Follow `.claude/references/CODING_CONVENTIONS.md`: `Route` + `RouteComponent`, import order, `import type`, single quotes, no `any`.
- Bootstrap utilities first. New CSS only in `src/styles/index.scss`. No new packages.
- Don't change tool logic beyond what each row says (e.g. leave the CSV parser and MD5 code alone).

## Test Cases

`Testing Workflow: Skip-Testing` → `check` + manual browser cases only. No test files.

| ID | Covers | Type | Preconditions | Steps / Input | Expected Result |
| -- | ------ | ---- | ------------- | ------------- | --------------- |
| TC-01 | all CS | check | none | `yarn build` | exit 0, no TS errors |
| TC-02 | all CS | check | none | `npx eslint .` (no `--fix`) | exit 0, 0 errors |
| TC-03 | CS-01, 07, 08, 10, FR-1, FR-9 | browser (manual) | `yarn dev`, 1440×900 | 1. Open `/#/` | Sidebar on the left with 5 group headings and 24 links. Main area shows "All tools" grouped by the same 5 groups. No footer under the main area. |
| TC-04 | CS-07, FR-2 | browser (manual) | as TC-03 | 1. Press Ctrl+K (⌘+K on mac) 2. Type `json` 3. Press Enter | 1: search gets focus. 2: only "JSON Viewer" is listed. 3: URL `/#/json-viewer`, the query is cleared, the JSON Viewer link is highlighted. Typing `zzz` shows "No tools found". |
| TC-05 | CS-06, FR-4 | browser (manual) | as TC-03 | Open `/#/jwt-decoder` | Slim header: small icon + "JWT Decoder" on one line. No "Back to Home". Sidebar highlights JWT Decoder. |
| TC-06 | CS-08, FR-3 | browser (manual) | 390×844 | 1. Open `/#/` 2. Tap ☰ 3. Tap "MD5" | 1: no sidebar shown. 2: drawer opens with search + list. 3: goes to `/#/md5` and the drawer closes. |
| TC-07 | CS-19, CS-04, FR-6, FR-8 | browser (manual) | 1440×900 | 1. Open `/#/jwt-decoder` 2. Paste `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c` 3. Click Copy on Payload 4. Change the token to `abc` | 2: Header shows `"alg": "HS256"`, Payload shows `"name": "John Doe"`, with no click. 3: the button shows "Copied", no alert dialog. 4: Alert "Invalid JWT format". |
| TC-08 | CS-11, FR-5 | browser (manual) | 1440×900 | Open each of the 24 tool routes | Every page loads with no console error. The first input panel sits above the output panel (output top ≥ input bottom). No old Back button. |
| TC-09 | CS-18, CS-02 | browser (manual) | as TC-07 | `/#/json-viewer`: type `{"a":[1,2]}`, then `{` | The tree shows `a` after a short pause. Then Alert with the parse error. |
| TC-10 | CS-30 | browser (manual) | as TC-07 | `/#/string-converter`: type `hello world`, pick "camelcase" | Output `helloWorld` with no Convert button |
| TC-11 | CS-21 | browser (manual) | as TC-07 | `/#/md5`: type `hello` | Output `5d41402abc4b2a76b9719d911017c592` |
| TC-12 | CS-24 | browser (manual) | as TC-07 | `/#/minify-prettify`, type JSON: input `{ "a": 1 }` → pick Minify → then input `{` | Minify → `{"a":1}`. `{` → Alert shown and the output is empty |
| TC-13 | CS-34 | browser (manual) | as TC-07 | `/#/url-encoder-decoder`: Encode `a b&c` → then Decode `%E0%A4%A` | Encode → `a%20b%26c`. Decode → Alert "Invalid input" |
| TC-14 | CS-33 | browser (manual) | as TC-07 | `/#/timestamp-to-date`: empty, then `0` (seconds, UTC) | Empty → placeholder, no error. `0` → a date showing Jan 1, 1970, 12:00:00 AM |
| TC-15 | CS-15, CS-22, CS-25, CS-32, FR-7 | browser (manual) | as TC-07 | Open image-converter, mock-data-generator, text-generator, mermaid-viewer | The first three still show their Convert / Generate JSON / Generate button. Mermaid renders the sample on load and updates after an edit. |
| TC-16 | CS-07, CS-08 | browser (manual) | as TC-03 | Click Donate in the sidebar, then click outside. Click "My Resume". | The QR shows, then hides. Resume opens `/#/resume` in a new tab, with no sidebar. |

- Test commands: runner (Haiku) `yarn build`, `npx eslint .`; browser runner (Opus): manual in Claude in Chrome against `yarn dev`.

## Reuse

- `copyToClipboard` `src/helpers/copy.ts:1` (R-01, R-04), changed to return a Promise.
- Donate QR logic `src/components/AppShell.tsx:8-19, 43-84` (R-01), moved into the sidebar.
- Existing `.tool-card` and `.code-output` classes in `src/styles/index.scss` (R-01).
- react-bootstrap `Offcanvas` with `responsive` (react-bootstrap 2.10.10, R-01).

## References

| ID | Question | File | Key links |
| -- | -------- | ---- | --------- |
| R-01 | Shell, home list, styles, helpers, versions | `research/R-01-shell-home-styles.md` | `src/pages/index.tsx:12-37`, `src/components/AppShell.tsx:7-84`, `src/components/ToolPageLayout.tsx:4-29`, `src/styles/index.scss` |
| R-02 | Tools group A (8) | `research/R-02-tools-group-a.md` | base64-image-preview … jwt-decoder |
| R-03 | Tools group B (8) | `research/R-03-tools-group-b.md` | markdown-viewer … on-key-down |
| R-04 | Tools group C (8) | `research/R-04-tools-group-c.md` | query-params-parser … word-counter |

## Verification

- `yarn build` and `npx eslint .` pass (saved in `evidence/`).
- Browser TC-03 to TC-16 in Chrome at 1440 and 390 widths, with screenshots in `evidence/`.

## Risks & Assumptions

- Live regex test: a catastrophic pattern can freeze the tab after the 300ms pause. Today it only freezes on click. Accepted for live mode.
- Removing the "My Resume" card from home: Resume stays in the top bar.
- No dark mode, no layout or tool logic changes beyond the rows above.
- About 30 files change in one commit (user's "all in one go" choice).

## Open Questions / Blockers

- none

## Status

- [x] Ready to execute

## Task List

| # | Status | Task | Role (model) | Spec / TC | Depends | Acceptance Criteria |
| - | ------ | ---- | ------------ | --------- | ------- | ------------------- |
| 1 | TODO | Shared parts + shell + home | developer (sonnet) | CS-01 … CS-10 | none | matches CS-01 … CS-10. `yarn build` passes. |
| 2 | TODO | Tools group A (8 pages) | developer (sonnet) | CS-11 … CS-19 | 1 | matches each row |
| 3 | TODO | Tools group B (8 pages) | developer (sonnet) | CS-11, CS-20 … CS-27 | 1 | matches each row |
| 4 | TODO | Tools group C (8 pages) | developer (sonnet) | CS-11, CS-28 … CS-35 | 1 | matches each row |
| 5 | TODO | Run checks | runner (haiku) | TC-01, TC-02 | 2, 3, 4 | both PASS |
| 6 | TODO | Run browser cases | browser-runner (opus) | TC-03 … TC-16 | 5 | every TC PASS, screenshots saved |

## Spec notes after approval

- CS-36 (small fix, no behaviour change): `src/pages/admin/-components/JsonTools.tsx:61` also calls `copyToClipboard`. Since CS-03 removes the `alert`, its button uses `CopyButton` (same label) to keep visible feedback. Added to task 4.
- CS-37 (user request, no behaviour change): `useDebouncedValue` moves from `src/helpers/` to a new `src/hooks/` folder; imports updated.

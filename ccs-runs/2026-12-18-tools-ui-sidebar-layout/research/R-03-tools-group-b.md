# R-03 — Research — inventory of tool pages (group B)

- From: researcher (`party-mode-researcher`, haiku)
- Research ID: R-03
- Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-tools-ui-sidebar-layout/research/R-03-tools-group-b.md
- Date: 2026-12-19
- Status: complete

## Question

- For each tool in `src/pages/_tools/<name>/index.lazy.tsx` (markdown-viewer, md5, mermaid-viewer, meta-generator, minify-prettify, mock-data-generator, npm-script, on-key-down): ToolPageLayout props, Row/Col layout with fixed heights, inputs, outputs, actions (buttons, copy helper), trigger (click vs live, cheap vs heavy compute), errors, special behaviour (third-party components, download, keyboard listeners). Path:line for each fact.

## Findings

### Shared

- ToolPageLayout: `src/components/ToolPageLayout.tsx:4-9` props `title`, `icon`, `fluid?` (default `'xl'` at L11), `children`. Renders back link (L13-21), title block (L22-27), then children.
- No tool passes `fluid`, so all 8 use `xl`.
- Layout pattern (all 8): `<Row xs={1} md={1} lg={2} xl={2} xxl={2}>` with two `<Col className='mb-3'>`, each holding a `Card className='h-100 …'`. Only markdown-viewer and mermaid-viewer add `mb-3` on the Row.
- Copy helper: `src/helpers/copy.ts:1-3` `copyToClipboard(text)` → `navigator.clipboard.writeText(...).then(() => alert('Copied to clipboard!'))`. No `.catch`, so a rejected write is unhandled.
- Not one of the 8 uses download, file input, or a global keyboard listener.

### 1. markdown-viewer — `src/pages/_tools/markdown-viewer/index.lazy.tsx`

- ToolPageLayout: L18 `title='Markdown Viewer' icon='bi-markdown'`, fluid default.
- Layout: Row L19 → Col L20 (input card) + Col L37 (output card). Textarea `height: 600px` L32; output div `height: 600px; overflow: auto` L45.
- Inputs: textarea rows 15 L26-33, state `markdown` L13.
- Outputs: `MarkdownPreview` (`@uiw/react-markdown-preview`) when non-empty L47-53; placeholder `<p>` L55.
- Actions: none (no copy, no download).
- Trigger: already live (`onChange` L30). Re-renders the markdown on every keystroke, no debounce or memo. Medium cost (markdown parse and render).
- Errors: none.
- Special: third-party import L2. Leftover comment L15.

### 2. md5 — `src/pages/_tools/md5/index.lazy.tsx`

- ToolPageLayout: L124 `title='MD5' icon='bi-lock'`, fluid default.
- Layout: Row L125 (no className) → Col L126 (input) + Col L148 (result). No fixed heights; textareas are `rows={8}` (L136, L165).
- Inputs: textarea (no placeholder) L134-139, state `input` L116.
- Outputs: readonly textarea 'MD5 (hex)' L165, value `result ?? ''`, state `result` L117 (`string | null`).
- Actions: 'Compute MD5' button L141-143 → `handleCompute` L119-121 → `setResult(md5(input))`. Copy icon button L157-163 → `copyToClipboard(result ?? '')` L160 (copies an empty string before any compute).
- Trigger: click only (not live). Compute is pure JS: custom `md5()` L17-113, `TextEncoder` via `toUtf8Bytes` L12-15. Cheap for short text, O(n) for large text. The K table is rebuilt on every call (L21-24).
- Errors: none.
- Special: no third-party libraries.

### 3. mermaid-viewer — `src/pages/_tools/mermaid-viewer/index.lazy.tsx`

- ToolPageLayout: L88 `title='Mermaid Viewer' icon='bi-diagram-3'`, fluid default.
- Layout: Row L89 (`mb-3`) → Col L90 (input) + Col L107 (output). Textarea `height: 600px` L102; output div `height: 600px; overflow: auto` L115.
- Inputs: textarea rows 15 L96-103, state `markdown` L85. Initial value is `sample` (L61-82, markdown with two mermaid blocks), so the output is populated on load.
- Outputs: `MarkdownPreview` with `components={{ code: Code }}` L118-124. Mermaid fences become inline SVG.
- Actions: none.
- Trigger: live. `Code` (L17-59) runs `mermaid.render` inside a `useEffect` (L31-48) for each mermaid block whenever `code` changes. No debounce, so this is the heaviest live candidate: a full mermaid render per keystroke per diagram. Element ids come from `randomid` (L14).
- Errors: render error is written as raw `String(error)` into the container's `innerHTML` (L38-40). No Alert styling. Invalid markdown outside mermaid is not reported.
- Special: `mermaid` import L3; `getCodeString` from `rehype-rewrite` L6; `@uiw/react-markdown-preview` L2. SVG is inserted with `innerHTML` L38.

### 4. meta-generator — `src/pages/_tools/meta-generator/index.lazy.tsx`

- ToolPageLayout: L54 `title='Meta Generator' icon='bi-tags'`, fluid default.
- Layout: Row L55 → Col L56 (input card) + Col L105 (output card). Description textarea rows 3 L70. Output textarea rows 15 `minHeight: 600px` L127.
- Inputs (6): Title text L64 (state `title` L13); Description textarea L68-73 (`description` L14); URL `type=url` L77 (`url` L15); Image URL `type=url` L81 (`image` L16); Favicon URL `type=url` L85-89 (`favicon` L17); Site Name text L93-97 (`siteName` L18).
- Outputs: readonly textarea L121-128, state `generatedMeta` L19, with placeholder.
- Actions: 'Generate Meta Tags' button L99-101 → `handleGenerate` L21-51 (builds an array and joins with `\n`). Copy icon button L113-119 → `copyToClipboard(generatedMeta)` L116.
- Trigger: click only. Compute is trivial string concatenation, so it is a good live candidate. Always emits charset, viewport, og:type and twitter:card (L25-26, L48-49). Favicon `<link>` is emitted even when blank (L24).
- Errors: none. Field values are interpolated into attributes without escaping (L23-49), so a `"` in a value breaks the output tag.
- Special: none.

### 5. minify-prettify — `src/pages/_tools/minify-prettify/index.lazy.tsx`

- ToolPageLayout: L49 `title='Minify / Prettify' icon='bi-code-slash'`, fluid default.
- Layout: Row L50 → Col L51 (input) + Col L84 (output). Input textarea rows 10 `minHeight: 300px` L71. Output textarea `height: 450px` L107.
- Inputs: Type select (`json` / `js` / `html`) L59-63, state `type` L13 (default `'json'`). Textarea L65-72, state `input` L14.
- Outputs: `Alert variant='danger'` L90 when `error`; readonly output textarea L101-108, state `output` L15.
- Actions: 'Minify' button L74-76 → `handleMinify` L18-31. 'Prettify' button L77-79 → `handlePrettify` L33-46. Copy icon button L93-99 → `copyToClipboard(output)` L96.
- Trigger: click only. JSON is `JSON.parse` / `stringify` (cheap). JS and HTML use naive regex replacements (L28-29, L43-44), which are cheap but will also alter string literals.
- Errors: only JSON parse errors. `setError` L25 and L40 → Alert in the Output card (L90), not in the input card. `error` is cleared at the start of each click (L19, L34). Output is not cleared on error, so stale output stays visible beside the alert. JS and HTML never set an error.
- Special: none. Output label `Form.Label` L92 duplicates the Card title "Output" L88.

### 6. mock-data-generator — `src/pages/_tools/mock-data-generator/index.lazy.tsx`

- ToolPageLayout: L191 `title='Mock Data Generator' icon='bi-database-fill-gear'`, fluid default.
- Layout: Row L192 → Col L193 (schema builder) + Col L227 (output). No fixed heights. Output is `<pre className='code-output'>` L233-235 with no max-height.
- Inputs: schema builder (state `schema: Field[]` L61; `Field` type L12-17; recursive `renderFields` L86-157). Per field: key input L110-115, data type `input type='search'` with `<datalist>` L123-136. Number of records `input type=number` L203-209, state `numberOfRecords` L63, `min=1`, no upper cap.
- Outputs: `<pre>` with `generatedJson` or placeholder L233-235, state L62.
- Actions: 'Add Field' L214-216 → `addField()` L66-70. Per field: trash button L96-103 → `removeField` L76-84 (removes the subtree). 'Add Subfield' L142-149 (only when type is `object`) → `addField(id)`. 'Generate JSON' L219-221 → `generateJson` L159-188. No copy or download.
- Trigger: click only. Compute: faker bulk generation in a loop over `numberOfRecords` (L186), unbounded. Heavy for large N. `getFakerMethods` L19-50 walks the faker object tree once at mount (`useMemo` L64). Its result fills the datalist (L131-135) with every method as an option.
- Errors: none shown. From reading the code (not run): `generateValue` L160-167 dereferences a faker path. A field with a key and an empty or unknown type would throw a TypeError inside the click handler, so the output does not update and no message appears.
- Special: `@faker-js/faker` import L1 (large library). `generateUUID` L52-58 for field ids. No keyboard listeners.

### 7. npm-script — `src/pages/_tools/npm-script/index.lazy.tsx`

- ToolPageLayout: L100 `title='NPM Script Generator' icon='bi-box-seam'`, fluid default.
- Layout: Row L101 → Col L102 (input, textarea `minHeight: 650px` L114) + Col L119 (output: six readonly textareas `rows={2}`, L139-240).
- Inputs: package.json textarea rows 12 L108-115, state `packageJson` L13 (`handlePackageJsonChange` L95-97).
- Outputs: six readonly monospace textareas read from `commands` (L93): NPM deps L139-145, NPM devDeps L158-164, Yarn L177-183, Yarn devDeps L196-202, PNPM L215-221, PNPM devDeps L234-240.
- Actions: six copy buttons, each `copyToClipboard(commands.<x>)`: L134 (npm), L153 (devNpm), L172 (yarn), L191 (devYarn), L210 (pnpm), L229 (devPnpm). Buttons sit at L131-137, L150-156, L169-175, L188-194, L207-213, L226-232. When a section is empty, the copy text is a `# No … found` comment line.
- Trigger: already live. `useMemo` `parseResult` L15-91 recomputes on each `packageJson` change. Compute is cheap (`JSON.parse` plus string join). No debounce needed.
- Errors: parse failure sets `error: 'Invalid JSON format: …'` L88. It is shown as `Alert variant='danger'` L125, and the outputs are hidden (L126). Valid non-object JSON such as `null` also lands in the catch (`parsed.dependencies` at L33 throws), so it shows the same message. Reading of code, not run.
- Special: dependencies are emitted as raw version strings `name@version` (L34, L38), with no normalisation.

### 8. on-key-down — `src/pages/_tools/on-key-down/index.lazy.tsx`

- ToolPageLayout: L35 `title='On Key Down' icon='bi-keyboard'`, fluid default.
- Layout: Row L36 → Col L37 (input) + Col L52 (output). Textarea rows 8 L45, no fixed height. Output `<pre className='code-output'>` L59 and L61-63, no height.
- Inputs: uncontrolled textarea (no `value`) L43-48 with `onKeyDown={handleKeyDown}` L46.
- Outputs: `JSON.stringify(keyEvent, null, 2)` in a `<pre>` L59 (fields `key`, `code`, `altKey`, `ctrlKey`, `shiftKey`, `metaKey`); placeholder text L61-63. State `keyEvent` L21, type `KeyEventInfo` L11-18.
- Actions: none.
- Trigger: already live. Each keydown sets state (L23-32). No compute.
- Errors: none.
- Special: the keyboard listener is React `onKeyDown` on the textarea only (not `window`). It works only while the textarea has focus. No `keyup` handling.

## Sources

- none (codebase-only research)

## Not Found

- Nothing requested was missing. Web docs were not needed. Library versions (mermaid, faker, @uiw/react-markdown-preview) were not checked.
- Graph query (`graphify query`) returned file-level nodes only, so line numbers come from direct reads of the 8 tool files, the layout and the copy helper.

## Open Questions

- none

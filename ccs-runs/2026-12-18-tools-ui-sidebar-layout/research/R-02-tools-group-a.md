# R-02 — Research — tool page layout, inputs, outputs, triggers (group A)

- From: researcher (`party-mode-researcher`, haiku)
- Research ID: R-02
- Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-tools-ui-sidebar-layout/research/R-02-tools-group-a.md
- Date: 2026-12-18
- Status: complete

## Question

- Inventory the 8 tool pages (base64-image-preview, color-converter, csv-viewer, image-converter, image-to-base64, javascript-regex-test, json-viewer, jwt-decoder): ToolPageLayout props, Row/Col layout with fixed heights, inputs, outputs, actions (copy/download), trigger (click vs live; cheap vs heavy), errors, special components.

## Findings

### Shared facts

- `ToolPageLayout({ title, icon, fluid = 'xl', children })` renders a `Container` with a Back-to-Home link, icon and h1, then children — `src/components/ToolPageLayout.tsx:11-29`. No group A tool passes `fluid`, so all use `xl`.
- All 8 use the same two-column shell: `<Row xs={1} md={1} lg={2} xl={2} xxl={2}>` with two `<Col className='mb-3'>`, each holding a `Card className='h-100 shadow-sm border-0 rounded-3'`. Exception: javascript-regex-test's right column stacks two cards.
- `copyToClipboard(text)` = `navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'))` — `src/helpers/copy.ts:1-3`. Used in group A only by color-converter and image-to-base64.
- No group A tool uses drag/drop. File inputs exist only in image-converter and image-to-base64.

### 1. base64-image-preview — `src/pages/_tools/base64-image-preview/index.lazy.tsx`

- Props: title 'Base64 Image Preview', icon 'bi-eye' (L89). Row lg=2 (L90); Col L91 input card, Col L116 preview card.
- Layout heights: input textarea `minHeight: '300px'`, rows 12 (L101, L105); preview img `maxHeight: 60vh` (L134).
- Inputs: textarea `input` (L99-106), raw base64 or data URL.
- Outputs: `<img src={dataUrl}>` (L128-136); placeholder text (L123-127).
- Actions: "Preview" button (L109) → `handlePreview` (L75-86) → `normalizeInputToDataUrl` (L38-68). No copy, no download.
- Trigger: click only. Compute: `atob` on the whole string plus magic-byte check (`detectImageMimeFromBase64` L11-36). Cheap for small input, heavy for multi-MB strings. Recognises PNG, JPEG, GIF, SVG only (L20-29).
- Errors: `Alert variant='danger'` in preview card (L122). Messages: 'No input provided', 'Invalid data URL', 'Data URL contains invalid base64', 'Input is not a recognized base64 image' (L39-66).
- Special: none. No drag/drop.

### 2. color-converter — `src/pages/_tools/color-converter/index.lazy.tsx`

- Props: title 'Color Converter', icon 'bi-palette' (L119). Row lg=2 (L120); Col L121 holds HEX + RGB + HSL inputs in one card; Col L204 holds preview card.
- Layout heights: preview swatch `height: '160px'` (L213). No other fixed heights.
- Inputs: HEX text `hex` (L127-132, placeholder #000000); RGB number `rgb.r/g/b` (L137-166, range 0-255); HSL number `hsl.h/s/l` (L171-200, H 0-360, S and L 0-100).
- Outputs: swatch div with `backgroundColor: hex` (L210-218); text lines HEX, `rgb(r, g, b)`, `H°, S%, L%` (L219-256).
- Actions: three copy buttons (L224-230, L236-242, L248-254) → `copyToClipboard(hex)`, `copyToClipboard(rgb(...))`, `copyToClipboard(hsl(...))`.
- Trigger: LIVE already. Each onChange recomputes the other two fields: `handleHexChange` (L87-95), `handleRgbChange` (L97-104), `handleHslChange` (L106-116). No button. Compute is cheap integer math.
- Errors: none shown. Invalid HEX is ignored silently: the regex needs exactly 6 hex digits, no 3-digit shorthand (L18), and state only updates on a valid parse (L90-94). Out-of-range numbers are ignored silently (L99, L110).
- Special: none. No drag/drop.

### 3. csv-viewer — `src/pages/_tools/csv-viewer/index.lazy.tsx`

- Props: title 'CSV Viewer', icon 'bi-table' (L28). Row lg=2 (L29); Col L30 input, Col L50 output.
- Layout heights: input textarea `height: '450px'`, rows 10 (L38, L42); table wrapper `maxHeight: 500, overflow: 'auto'` (L57).
- Inputs: textarea `csvText` (L36-43).
- Outputs: react-bootstrap `Table striped bordered hover responsive` (L58-75). First row = header (L61), rest = body (L67-73). Placeholder L78.
- Actions: "Parse CSV" button (L44) → `handleParse` (L22-25) → `parseCSV` (L15-20). No copy, no download.
- Trigger: click only. Compute cheap (`trim().split('\n')` then `split(',')`).
- Errors: none. `parseCSV` never returns null in practice (L17). Naive split: quoted fields, `\r\n` line endings and other delimiters are not handled (L16, L18).
- Special: no third-party grid library.

### 4. image-converter — `src/pages/_tools/image-converter/index.lazy.tsx`

- Props: title 'Image Converter', icon 'bi-image' (L49). Row lg=2 (L50); Col L51 "Upload & Options", Col L100 "Preview / Download".
- Layout heights: none fixed. Output img is `img-fluid` (L108).
- Inputs: file input `accept='image/*'` (L57-62) → `file` (L17-22). Format select JPEG / PNG / WebP (L68-76) → `format`, default `image/jpeg` (L13). Quality `Form.Range` 0-1 step 0.01 (L81-87) → `quality`, default 0.5 (L14), shown with `toFixed(2)` (L89).
- Outputs: converted `<img>` (L108) and Download link (L109-115) with `download='converted.<subtype>'` (L111), e.g. `converted.jpeg`.
- Actions: "Convert" button (L94), disabled when no file. `handleConvert` (L24-46): `new Image()` → canvas `drawImage` → `canvas.toBlob(format, quality)` → `URL.createObjectURL` → `setConvertedUrl`. Download is a plain `<a download>`. No copy.
- Trigger: click only. Format and quality changes do not re-run. Compute HEAVY: full image decode, canvas raster and encode on the main thread.
- Errors: none shown. No `img.onerror` (only `onload`, L27-44). Missing 2d context returns silently (L30). Null blob ignored (L36-40). Quality only applies to JPEG and WebP (label L79).
- Special: object URLs from `URL.createObjectURL` (L37, L45) are never revoked. Choosing a new file clears the converted result (L20).

### 5. image-to-base64 — `src/pages/_tools/image-to-base64/index.lazy.tsx`

- Props: title 'Image to Base64', icon 'bi-image-fill' (L56). Row lg=2 (L57); Col L58 "Upload Image", Col L95 "Result".
- Layout heights: preview img `maxHeight: '20vh'` (L87). Readonly textareas rows 8 (L117) and rows 6 (L131). No fixed card height.
- Inputs: file input `accept='image/*'` (L64-69) → `handleFileChange` (L18-24) → `file`. File change clears all outputs (L19-21).
- Outputs: preview img (L83-88); Data URL textarea readonly (L117); Raw Base64 textarea readonly (L131), taken as the part after the first comma (L48-49).
- Actions: "Convert to Base64" button (L77), disabled when no file → `handleConvert` (L26-53) using `FileReader.readAsDataURL` (L52). Copy buttons: Data URL (L109-115, `copyToClipboard(dataUrl)`), Raw Base64 (L123-129, `copyToClipboard(rawBase64 || '')`).
- Trigger: click only. Compute: async read of the whole file into a data URL (about 1.33x size). Heavy for large images.
- Errors: `Alert variant='danger'` in the left (upload) card only (L75). Messages: 'Selected file is not an image' (L35, checks `file.type`), 'Failed to read file' (L43), 'Error reading file' (L51). 'No file selected' (L31) is unreachable because the button is disabled. The Result card shows only a placeholder and does not show the error (L101-103).
- Special: no size limit. No drag/drop.

### 6. javascript-regex-test — `src/pages/_tools/javascript-regex-test/index.lazy.tsx`

- Props: title 'JavaScript Regex Test', icon 'bi-search' (L39). Row lg=2 (L40); Col L41 holds "Regex Pattern" card (L42); Col L92 holds two stacked cards: "Test String" (L93) and "Results" (L110).
- Layout heights: none fixed. Test string textarea rows 5 (L100). Left card is `h-100` with no height.
- Inputs: regex text `regex` (L47-53); checkboxes g / i / m (L56-73) → `flags` object (L13); test string textarea `testString` (L98-104).
- Outputs: "Generated Regex" `<pre>` `/{regex}/flags` (L77-83, placeholder L85-87). Match list `<ul>` of `match` strings (L116-121). "No matches found." (L123).
- Actions: "Test Regex" button (L105) → `handleTest` (L18-36): `new RegExp(regex, flagStr)`, `testString.match(re)`, store array in `matches`. No copy.
- Trigger: generated-regex preview is LIVE (computed in render, L77-83). Match result is click only (L105). Matching is cheap, but a live match would run user patterns on every keystroke, which carries backtracking risk.
- Errors: `Alert variant='danger'` in Results card (L115) with the RegExp constructor message (L33-35). The error clears only on the next Test click (L19), not when the pattern changes.
- Special: without the `g` flag, `match` returns `[full, ...groups]`, so the list mixes the full match and capture groups, and no index is shown (L27-29).

### 7. json-viewer — `src/pages/_tools/json-viewer/index.lazy.tsx`

- Props: title 'JSON Viewer', icon 'bi-braces' (L30). Row lg=2 with `className='mb-3'` (L31); Col L32 input, Col L52 output.
- Layout heights: input textarea `height: '600px'`, rows 10 (L40, L47). Output wrapper `height: 600, overflow: 'auto'` (L60).
- Inputs: textarea `input` (L38-48).
- Outputs: third-party `ReactJson` tree (L61-67) with `src={parsed}`, `name={false}`, `collapsed={1}`, `enableClipboard={true}`, `displayDataTypes={false}`. Placeholder L70.
- Actions: no buttons. Copy comes from ReactJson's built-in clipboard (L65).
- Trigger: LIVE already. onChange sets input and runs `JSON.parse` on every keystroke (L42-45 → `handleInputChange` L17-27). Cheap for small JSON. Large documents re-render the tree on each keystroke, which can be heavy.
- Errors: `Alert variant='danger'` in Output card (L58) with the JSON.parse message. Shown only when input is non-empty (L25). `parsed && ...` (L59) means valid JSON `null`, `0`, `false` or `""` shows neither tree nor error.
- Special: `react-json-view` import (L4).

### 8. jwt-decoder — `src/pages/_tools/jwt-decoder/index.lazy.tsx`

- Props: title 'JWT Decoder', icon 'bi-shield-lock' (L45). Row lg=2 (L46); Col L47 input, Col L67 output.
- Layout heights: input textarea `minHeight: '500px'`, rows 6 (L55, L59). Output wrapper `height: '560px', overflow: 'auto'` (L73).
- Inputs: textarea `token` (L53-60).
- Outputs: three cards in the right column: Header `<pre><code>` (L82-84), Payload `<pre><code>` (L92-94), Signature `<p>` with break-all (L102). Placeholder L108.
- Actions: "Decode" button (L61) → `handleDecode` (L26-42): split on `.`, require 3 parts (L33), `base64UrlDecode` each part (L18-24), `JSON.parse`, then `JSON.stringify(..., null, 2)` into state (L36-38). No copy buttons.
- Trigger: click only. Compute cheap.
- Errors: `Alert variant='danger'` in Decoded card (L74) with `e.message`, e.g. 'Invalid JWT format' (L33) or atob/JSON.parse errors (L40).
- Special: no signature verification; the signature is echoed raw (L38). `atob` is used without UTF-8 decoding (L23), so non-ASCII payload text decodes wrongly. No exp/iat formatting.

## Summary for the redesign

- Already live (onChange, no button): color-converter, json-viewer. javascript-regex-test has a live generated-regex preview but matches on click.
- Click-only and cheap (candidates for live update): csv-viewer, jwt-decoder, base64-image-preview (cost grows with input size), javascript-regex-test match.
- Click-only and heavy (keep behind a button or debounce): image-converter (decode, canvas, encode), image-to-base64 (FileReader on the whole file).
- Copy UI exists in color-converter (3 buttons) and image-to-base64 (2 buttons). Download UI exists only in image-converter.
- Fixed heights in the current layout: base64-image-preview textarea 300px min (L105), color swatch 160px (L213), csv textarea 450px (L42) and table 500px (L57), image-to-base64 preview 20vh (L87), json-viewer 600px both sides (L47, L60), jwt-decoder 500px min (L59) and 560px output (L73).

## Sources

- none (codebase-only research)

## Not Found

- none. All 8 files were read in full.

## Open Questions

- none

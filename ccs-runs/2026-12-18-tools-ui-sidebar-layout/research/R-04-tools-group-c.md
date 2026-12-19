# R-04 — Research — tools group C inventory (layout, inputs, outputs, triggers)

- From: researcher (`party-mode-researcher`, haiku)
- Research ID: R-04
- Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-tools-ui-sidebar-layout/research/R-04-tools-group-c.md
- Date: 2026-12-19
- Status: complete

## Question

- Inventory each tool page in `src/pages/_tools/<name>/index.lazy.tsx` for: ToolPageLayout props; layout today (Row/Col, fixed heights, path:line); inputs (control and state var); outputs; actions (buttons, handler, copy helper); trigger (click vs live, cheap vs heavy); errors; special items (diff lib, timers, download). Tools: query-params-parser, regex-library, string-converter, text-diff-viewer, text-generator, timestamp-to-date, url-encoder-decoder, word-counter.

## Shared facts

- `ToolPageLayout` (`src/components/ToolPageLayout.tsx:11`) takes `title`, `icon`, `fluid` (default `'xl'`, line 11). `Container fluid={fluid} className='py-4'` (line 13). Renders a "Back to Home" link (lines 14-21) and a centered icon + h1 title (lines 22-27), then `children`.
- None of the 8 tools passes `fluid`, so all use the default `'xl'`.
- Copy helper: `copyToClipboard(text)` in `src/helpers/copy.ts:1-3` calls `navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'))`. No `.catch`, so a clipboard failure is unhandled.
- No `setInterval`, `setTimeout`, live clock, or download code in any of the 8 files. No `useEffect` or `useMemo` in any of them.
- Lib: `diffWords` from `diff` (`src/pages/_tools/text-diff-viewer/index.lazy.tsx:2`). package.json pins `"diff": "^8.0.2"` (`package.json:26`), `react-bootstrap` `^2.10.10` (`package.json:30`), `bootstrap` `^5.3.8` (`package.json:24`).
- Every card in these pages uses `Card className='... shadow-sm border-0 rounded-3'` with `Card.Title` icon headers.

## Findings

### 1. query-params-parser — `src/pages/_tools/query-params-parser/index.lazy.tsx`
- ToolPageLayout: title `'Query Params Parser'`, icon `'bi-question-circle'` (line 40), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2` (line 41), two `Col className='mb-3'` (lines 42, 60), each `Card h-100` (lines 43, 61). Output table wrapper has `maxHeight: '420px', overflow: 'auto'` (line 67).
- Inputs: `Form.Control type='text'` (line 48) → `input` (state line 12). Placeholder line 52.
- Outputs: `Table striped bordered hover responsive` Key/Value (lines 68-83) from state `params: [string,string][]` (line 13). Empty text at lines 86-88.
- Actions: `Button` "Parse" (line 54) → `handleParse` (lines 15-37). No copy button.
- Trigger: click only. Compute is cheap (`new URL` + `URLSearchParams`).
- Errors: none shown. Any failure → `setParams([])` (line 34), silently shows the empty-state text.
- Special: no diff/timer/download. Note: first `try` parses full URL, `catch` falls back to query-string parsing (lines 24-27).

### 2. regex-library — `src/pages/_tools/regex-library/index.lazy.tsx`
- ToolPageLayout: title `'Regex Library'`, icon `'bi-puzzle'` (line 63), no fluid.
- Layout: no state, no inputs. `patterns.map` renders one `Row className='mb-4'` per item (lines 64-65), one `Col` (line 66), `Card h-100` (line 67). Already stacked full width, no fixed heights.
- Inputs: none.
- Outputs: static list of 10 patterns, data array at lines 11-60 (name, pattern string, description). Each card shows the description (line 72) and the pattern in `<code className='bg-dark ...'>` (lines 73-75).
- Actions: none. No buttons, no copy.
- Trigger: static render, no compute.
- Errors: none.
- Special: pattern strings are literal `'/.../'` text, not compiled. The URL pattern is a multi-line string (lines 19-20).

### 3. string-converter — `src/pages/_tools/string-converter/index.lazy.tsx`
- ToolPageLayout: title `'String Converter'`, icon `'bi-fonts'` (line 57), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2` (line 58), two `Col mb-3` (lines 59, 90), `Card h-100` (lines 60, 91). Input textarea `rows={6}` with `style minHeight 250px` (lines 66-71). Output textarea `rows={6}` with `minHeight 380px` (lines 107-112), so rows and minHeight disagree.
- Inputs: `Form.Control as='textarea'` (lines 65-72) → `input` (state line 13). `Form.Select` "Conversion Type" (lines 75-82) → `conversion` (state line 15, default `'uppercase'`). Options: uppercase, lowercase, titlecase, camelcase, snakecase, reverse (lines 76-81).
- Outputs: readOnly textarea (lines 106-113) → `output` (state line 14).
- Actions: "Convert" `Button` (line 84) → `convert` (lines 17-54). Copy icon button (lines 98-104) → `copyToClipboard(output)` (`src/helpers/copy.ts`, imported line 6).
- Trigger: click only. Select changes do nothing until Convert is clicked. Compute is cheap (string ops and regex on the input).
- Errors: none.
- Special: `snakecase` and `camelcase` use regex replacements (lines 27-47). Not heavy for normal text.

### 4. text-diff-viewer — `src/pages/_tools/text-diff-viewer/index.lazy.tsx`
- ToolPageLayout: title `'Text Diff Viewer'`, icon `'bi-file-diff'` (line 45), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2 className='mb-3'` (line 46), two `Col` (lines 47, 81), each `Card h-100` (lines 48, 82). Left column holds a nested Card for Modified Text (lines 61-75). Input textareas use fixed `style height 200px` (lines 59, 72). Output container `height: 550, overflow: 'auto'` (line 88).
- Inputs: textarea `text1` (lines 53-60; state line 13, default "The quick brown fox jumps over the lazy dog."). Textarea `text2` (lines 66-73; state line 14, default "The quick brown dog jumps over the lazy fox.").
- Outputs: React node tree `diff` (state line 15), rendered in `<div className='bg-light ...'>` (line 90). Empty-state text (line 92). Added spans green (`#e6ffed`, lines 23-24), removed spans red (`#ffeef0`, lines 30-31), inline styles, no legend.
- Actions: "Compare" `Button` (line 76) → `computeDiff` (lines 17-42). No copy button.
- Trigger: click only. Compute runs `diffWords(text1 || '', text2 || '')` (line 18). This is the heaviest compute of the 8, and it grows with text size, so live updating needs a debounce.
- Errors: none. Empty result → empty-state text (lines 89-93).
- Special: diff library `diff` v8 (`diffWords`, `part.added` / `part.removed`, lines 21-28). Output is stored as JSX in state (line 15), so `setDiff` stores React nodes.

### 5. text-generator — `src/pages/_tools/text-generator/index.lazy.tsx`
- ToolPageLayout: title `'Text Generator'`, icon `'bi-shuffle'` (line 135), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2` (line 136), two `Col mb-3` (lines 137, 175), `Card h-100` (lines 138, 176). Output textarea `rows={12}`, `minHeight 300px` (lines 191-197).
- Inputs: `Form.Select` Type: lorem / numbers (lines 144-148) → `type` (state line 13, default `'lorem'`). `Form.Control type='number' min='1'` (lines 152-157) → `count` (state line 14, default 1). Its onChange is `parseInt(e.target.value) || 1` (line 156), so an empty field is forced to 1. `Form.Select` Unit: paragraphs / sentences / words (lines 162-166) → `unit` (state line 15, default `'paragraphs'`). Unit is shown only when `type === 'lorem'` (line 159).
- Outputs: readOnly textarea (lines 191-197) → `generatedText` (state line 16).
- Actions: "Generate" `Button` (line 169) → `handleGenerate` (lines 112-132). Copy icon button (lines 183-189) → `copyToClipboard(generatedText)` (line 186, import line 6).
- Trigger: click only. Compute is random (`Math.random`, lines 93, 96, 99, 122), so output differs on each run. No upper bound on `count`, so a large count is heavy. A live mode would need a cap or debounce.
- Errors: none. A `numbers` type ignores `unit` (line 128-129).
- Special: `loremWords` array, lines 18-88. Helpers `generateLorem` (lines 90-106), `generateNumbers` (lines 108-110).

### 6. timestamp-to-date — `src/pages/_tools/timestamp-to-date/index.lazy.tsx`
- ToolPageLayout: title `'Timestamp to Date'`, icon `'bi-clock'` (line 50), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2` (line 51), two `Col mb-3` (lines 52, 90), `Card h-100` (lines 53, 91). No fixed heights.
- Inputs: `Form.Control type='text'` (lines 60-65) → `timestamp` (state line 12, placeholder 'Enter timestamp...'). `Form.Select` Unit: seconds / milliseconds (lines 69-72) → `unit` (state line 13, default `'seconds'`). `Form.Select` Timezone: UTC, America/New_York, America/Los_Angeles, Europe/London, Asia/Tokyo (lines 76-82) → `timezone` (state line 14, default `'UTC'`).
- Outputs: `Alert variant='danger'` for error (line 96). `Alert variant='success'` with "Date:" label and `result` (lines 97-101). Placeholder text when neither (lines 102-104). `result` is a `toLocaleString('en-US', …)` string (lines 36-46, 46).
- Actions: "Convert" `Button` (line 84) → `convertTimestamp` (lines 18-47). No copy button.
- Trigger: click only. Compute is cheap (`parseFloat`, `new Date`, `Intl` formatting).
- Errors: shown inline as Alerts. `'Invalid timestamp'` when `parseFloat` gives NaN (lines 22-23). `'Invalid date'` when `getTime()` is NaN (lines 32-34). Note: `parseFloat` accepts partial input such as `"12abc"`. An empty field also shows 'Invalid timestamp' on Convert.
- Special: no live clock, no timers. Options include `fractionalSecondDigits: 3` (line 44). `timeZone` is an IANA name passed to `Intl`.

### 7. url-encoder-decoder — `src/pages/_tools/url-encoder-decoder/index.lazy.tsx`
- ToolPageLayout: title `'URL Encoder / Decoder'`, icon `'bi-link-45deg'` (line 30), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2` (line 31), two `Col mb-3` (lines 32, 69), `Card h-100` (lines 33, 70). Input textarea `rows={6}` (lines 38-44). Output textarea `rows={12}`, `className='font-monospace'` (lines 85-92). No minHeight.
- Inputs: textarea (lines 38-44) → `input` (state line 13). Radio group "Encode" / "Decode" (lines 46-61), `name='mode'` → `mode` (state line 15, default `'encode'`).
- Outputs: readOnly textarea (lines 85-92) → `output` (state line 14).
- Actions: primary `Button` (lines 63-65), label switches between "Encode" and "Decode", calls `handleProcess` (lines 17-27). Copy icon button (lines 77-83) → `copyToClipboard(output)` (line 80, import line 6).
- Trigger: click only. Radio change does not recompute. Compute is cheap (`encodeURIComponent` / `decodeURIComponent`).
- Errors: `try/catch` (lines 18-26). On a throw (for example a malformed `%` sequence in decode), the output is set to the string `'Error: Invalid input'` (line 25). Shown inside the output textarea, not as an Alert.
- Special: no timers or download.

### 8. word-counter — `src/pages/_tools/word-counter/index.lazy.tsx`
- ToolPageLayout: title `'Word Counter'`, icon `'bi-bar-chart-line'` (line 21), no fluid.
- Layout: `Row xs=1 md=1 lg=2 xl=2 xxl=2` (line 22), two `Col mb-3` (lines 23, 40), `Card h-100` (lines 24, 41). Input textarea `rows={12}`, `minHeight 300px` (lines 29-36). Stats in `table-responsive` / `table table-sm` (lines 46-74).
- Inputs: textarea (lines 29-36) → `text` (state line 12, placeholder 'Enter your text here...').
- Outputs: stats table with 6 rows: Words (line 50-51), Characters with spaces (54-55), Characters no spaces (58-59), Lines (62-63), Paragraphs (66-67), Estimated reading time (70-71). Values are plain numbers / `Math.ceil(wordCount / 200)`.
- Derived values, computed in render (no state): `wordCount` (line 14, `trim().split(/\s+/)`), `charCount` (line 15), `charCountNoSpaces` (line 16), `lineCount` (line 17), `paragraphCount` (line 18, `split(/\n\s*\n/)`).
- Actions: none. No buttons, no copy.
- Trigger: already live. Every render recomputes from `text`. Compute is cheap (string ops). Nothing needed to make it live.
- Errors: none.
- Special: no diff, timer, or download.

## Sources

- none (codebase-only research)

## Not Found

- No `fluid` prop is passed by any of the 8 tools (all default `'xl'`).
- No `useEffect`, `useMemo`, `setInterval`, or download code in these 8 files.
- Did not run `graphify explain "diff"` successfully, because the name is ambiguous. The package.json versions above come from a direct read at `package.json:24`, `:26`, `:30`.

## Open Questions

- none

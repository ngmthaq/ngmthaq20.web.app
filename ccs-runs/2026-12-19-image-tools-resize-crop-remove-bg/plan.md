# Title: Plan — Image Crop & Resize tool

- Classification: feature
- Description: Add a new tool page where you crop, rotate and resize an image in the browser, then download it as PNG, JPEG or WebP.
- Approved: 2026-12-19. Browser check allowed: yes (Claude in Chrome on `yarn dev`).

---

## Context

- The site has Image Converter and Image to Base64, but no way to crop, rotate or resize an image (R-01).
- Goal: one new tool, "Image Crop & Resize", under **Converters**. Everything runs in the browser, with no upload to a server.
- The "remove background" tool from the first request was dropped by the user during brainstorming.

## Approach Summary / Goal

- **react-easy-crop** (MIT, about 7 kB, works with React 19) gives the drag and zoom crop box and the rotation (R-03).
- Our own canvas code in the page file does the export. It draws the rotated image, cuts out the crop area, scales it to the output size, and calls `canvas.toBlob` (R-03, follows the pattern in `image-converter/index.lazy.tsx:26-47`, R-01).
- The tool is registered by adding one entry to `TOOLS` in `src/helpers/tools.ts`. The home grid and the sidebar update on their own (R-01).

## Functional Requirements

- FR-1: The tool shows on the home page and in the sidebar under "Converters", named "Image Crop & Resize", path `/image-crop-resize`, icon `bi-crop`.
- FR-2: You choose an image file. Any other file type shows an error.
- FR-3: You crop by dragging and zooming (zoom 1–3). Aspect presets: Original, 1:1, 4:3, 3:4, 16:9, 9:16.
- FR-4: You rotate with a slider (−180° to 180°, 1° steps) and with "Rotate left 90°" / "Rotate right 90°" buttons. A "Reset" button restores crop, zoom and rotation.
- FR-5: You set the output width and height. They default to the crop size in pixels. "Keep aspect ratio" (on by default) updates the other field when you change one.
- FR-6: You choose the format: PNG, JPEG or WebP. JPEG and WebP have a quality slider (10–100 %, default 92 %). WebP shows only when the browser can export it.
- FR-7: "Apply" makes the result. The result panel shows a preview, the size (W × H px), the file size (KB) and a Download button with the file name `<original-name>-edited.<ext>`.

## Non-Functional Requirements

- Old object URLs are revoked when a new image or result replaces them, and when you leave the page (no memory leak).
- Every image stays on your device. No network calls.
- Follows `CODING_CONVENTIONS.md`: Bootstrap utilities, react-bootstrap, `ToolPageLayout` + `ToolPanel`, local state only.

## Files in Scope

- `package.json`, `yarn.lock` (add `react-easy-crop`)
- `src/pages/_tools/image-crop-resize/index.lazy.tsx` (new)
- `src/helpers/tools.ts` (one new entry)
- `src/router/routeTree.gen.ts` (the Vite plugin regenerates it, not edited by hand)

## Code Spec

- Spec version: v1

| ID | File | Action | Signature / Shape | Data Flow | Error Handling |
| --- | --- | --- | --- | --- | --- |
| CS-01 | `package.json` | modify | dependency `react-easy-crop` `^6.2.5` via `yarn add react-easy-crop` | — R-03 [react-easy-crop README] | install fails → report blocker |
| CS-02 | `src/helpers/tools.ts` | modify | new `ToolItem` `{ name: 'Image Crop & Resize', path: '/image-crop-resize', icon: 'bi-crop', category: 'Converters' }`, placed right after the Image Converter entry (or last in Converters) | TOOLS → home grid `src/pages/index.tsx:18-37` and `ToolSidebar.tsx:64-86` — R-01 | `path` is typed from the route tree, so CS-03 must exist first (R-01) |
| CS-03 | `src/pages/_tools/image-crop-resize/index.lazy.tsx` | create | `export const Route = createLazyFileRoute('/_tools/image-crop-resize/')({ component: RouteComponent })`; `function RouteComponent()`. Module-level: `type OutputFormat = 'image/png' \| 'image/jpeg' \| 'image/webp'`; `ASPECTS: { label: string; value: number \| null }[]` (null = Original, meaning image width / height); `supportsWebp(): boolean` (a 1×1 canvas `toDataURL('image/webp')` starts with `data:image/webp`, checked once with `useMemo`); `getRotatedSize(width: number, height: number, rotation: number): { width: number; height: number }`; `renderImage(image: HTMLImageElement, crop: Area, rotation: number, outWidth: number, outHeight: number, format: OutputFormat, quality: number): Promise<Blob>` (`Area` from react-easy-crop, type import) | File input → `file.type.startsWith('image/')` → `URL.createObjectURL` → `<Cropper image aspect crop zoom rotation onCropChange onZoomChange onRotationChange onCropComplete>` in a box about 400 px high → `croppedAreaPixels` (in rotated bounding-box pixels, R-03) sets width / height inputs → Apply → load `HTMLImageElement` → `renderImage`: canvas A = `getRotatedSize` (`w = \|W·cos\| + \|H·sin\|`, `h = \|W·sin\| + \|H·cos\|`), translate to center, rotate, `drawImage(img, −W/2, −H/2)`; canvas B = outW × outH, fill white first for JPEG only, `drawImage(A, crop.x, crop.y, crop.w, crop.h, 0, 0, outW, outH)`; `B.toBlob(cb, format, quality)` → result object URL → `<img>` + `<a download className='btn btn-primary'>` (pattern `image-converter/index.lazy.tsx:94-101`) — R-01, R-03 | non-image file → `<Alert variant='danger'>` "Please choose an image file."; width or height not an integer 1–10000 → Alert "Width and height must be whole numbers from 1 to 10000." and Apply disabled; image fails to load or `toBlob` gives null → Alert "Could not process this image." ; WebP chosen but `blob.type` is not `image/webp` → same Alert (safety net) |

### Conventions for this spec

- Single quotes, semicolons, trailing commas, `x => x`. Import order builtin → external → internal → parent → sibling. `import type { Area } from 'react-easy-crop'`.
- Layout: `ToolPageLayout title='Image Crop & Resize' icon='bi-crop'`. Panel 1, "Image": file input + Cropper. Panel 2, "Options": aspect `Form.Select`, zoom `Form.Range`, rotation `Form.Range` + 90° buttons + Reset, width / height `Form.Control type='number'`, "Keep aspect ratio" `Form.Check`, format `Form.Select`, quality `Form.Range`, primary "Apply" button. Panel 3, "Result": shown only after Apply. Icons `bi bi-*`.
- All logic stays in the page file. No new shared helper, no flip, no free-form crop.

## Test Cases

`Testing Workflow: Skip-Testing`, so there are no test files. CLI checks plus manual browser cases.

| ID | Covers | Type | Preconditions | Steps / Input | Expected Result |
| --- | --- | --- | --- | --- | --- |
| TC-01 | CS-01–03 | check | deps installed | `yarn build` | exit 0, no TS errors |
| TC-02 | CS-02, CS-03 | check | none | `yarn lint` | exit 0, no errors left |
| TC-03 | FR-1, CS-02 | browser (manual) | `yarn dev` running | 1. Open `/#/` 2. Look in Converters 3. Search "crop" in the sidebar 4. Click the item | "Image Crop & Resize" with crop icon in both lists; `/#/image-crop-resize` opens with the title |
| TC-04 | FR-2, FR-3, FR-7 | browser (manual) | a PNG test image (e.g. 800×600) | 1. Choose the PNG 2. Aspect 1:1 3. Drag the box 4. Apply | Cropper shows the image; result is square (W = H), shows W × H and KB; Download name `<name>-edited.png` |
| TC-05 | FR-4, FR-5 | browser (manual) | 800×600 PNG loaded, aspect Original, zoom 1 | 1. Click "Rotate right 90°" 2. Check width / height 3. Apply | width / height read 600 × 800; result is 600 × 800 and turned 90° clockwise |
| TC-06 | FR-4 | browser (manual) | image loaded | 1. Set rotation slider to 45 2. Apply 3. Click Reset | result is rotated 45°; Reset sets zoom 1, rotation 0, centered crop |
| TC-07 | FR-5 | browser (manual) | 800×600 loaded, Original, keep ratio on | 1. Set width to 400 2. Apply | height changes to 300; result is 400 × 300 |
| TC-08 | FR-6 | browser (manual) | image loaded, Chrome | 1. Format JPEG, quality 50 2. Apply 3. Format WebP 4. Apply | quality slider shows for JPEG / WebP and hides for PNG; downloads end in `.jpg` / `.webp`; JPEG of a transparent PNG has a white background |
| TC-09 | CS-03 errors | browser (manual) | page open | 1. Choose a `.txt` file | Alert "Please choose an image file." and no cropper |
| TC-10 | CS-03 errors | browser (manual) | image loaded | 1. Set width to 0 | Alert "Width and height must be whole numbers from 1 to 10000." and Apply disabled |

- Test commands: runner (Haiku) `yarn build`, `yarn lint`; browser runner (Opus): manual, Claude in Chrome.

## Reuse

- `ToolPageLayout` (`src/components/ToolPageLayout.tsx:3-8`), `ToolPanel` (`src/components/ToolPanel.tsx:3-9`): R-01
- Canvas + `toBlob` + download link pattern: `src/pages/_tools/image-converter/index.lazy.tsx:26-47, 94-101` (R-01)
- File type check: `image-to-base64/index.lazy.tsx:35` (R-01)

## References

| ID | Question | File | Key links |
| --- | --- | --- | --- |
| R-01 | Tool page pattern, registry, image precedents | `research/R-01-tool-page-pattern.md` | `src/helpers/tools.ts:10-134`, `image-converter/index.lazy.tsx:26-101`, `firebase.json:7-16` |
| R-02 | In-browser background removal libraries (not used, feature dropped) | `research/R-02-bg-removal-libraries.md` | npm @imgly, transformers.js, MediaPipe |
| R-03 | Crop library + canvas math + toBlob support | `research/R-03-crop-library.md` | github.com/ValentinH/react-easy-crop, caniuse WebP toBlob |

## Verification

- `yarn build` and `yarn lint` pass. Output saved to `evidence/terminal/`.
- TC-03 – TC-10 in Chrome on `yarn dev`. Screenshots saved to `evidence/browser/`.

## Risks & Assumptions

- react-easy-crop has no free-form crop. The box always keeps an aspect ratio, so I added presets.
- I picked the tool name, path and icon (`Image Crop & Resize`, `/image-crop-resize`, `bi-crop`).
- R-03 could not check the library's own `getCroppedImg` file, which returned 404. The spec uses our own math (R-03), and TC-05 and TC-06 check it.
- Very large images (above about 16 000 px after rotation) can hit browser canvas limits. These show the "Could not process this image." error.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute

## Task List

| # | Status | Task | Responsible Role (model) | Spec / TC IDs | Dependencies | Acceptance Criteria | Skills |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | TODO | Add react-easy-crop, create the page, register the tool | developer (sonnet) | CS-01, CS-02, CS-03 | none | matches CS-01–03 | `guides/CLEAN_CODE/ENTRY_POINT.md` |
| 2 | TODO | Run build + lint | runner (haiku) | TC-01, TC-02 | task 1 | both PASS | `shared/EVIDENCE.md` |
| 3 | TODO | Run the browser cases | browser-runner (opus) | TC-03 – TC-10 | task 2 | every TC PASS | `shared/BROWSER_RULES.md` |

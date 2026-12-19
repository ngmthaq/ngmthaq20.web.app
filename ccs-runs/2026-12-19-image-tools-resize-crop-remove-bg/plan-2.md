# Title: Plan — Image Crop & Resize tool (spec revision)

- Spec version: v2 (changes only; everything not listed here stays as in `plan.md`)
- Approved: 2026-12-19
- Reason: TC-05 FAIL in the first browser run. "Rotate right 90°" on 800×600 gave 450×600, not 600×800. react-easy-crop fits the media to the box before it rotates, so after a quarter turn the media is taller than the box and zoom 1 cannot cover it. Review also found that the 90° buttons clamp at ±180° (`index.lazy.tsx:198-201`), so they stop after two clicks.

## Changes

| Item | Before (v1) | After (v2) |
| --- | --- | --- |
| FR-4 / CS-03 90° buttons | add ±90° to `rotation`, clamped to ±180° | change a new state `quarterTurns` (0–3, wraps: `(q + 1) % 4`, `(q + 3) % 4`). A derived source image is drawn on a canvas, turned by `quarterTurns × 90°`, and given to `<Cropper image>` as an object URL. The cropper sees an already turned image, so "Original" covers all of it. |
| CS-03 rotation slider | −180° to 180°, total rotation | same range and state `rotation`, label "Fine rotation ({rotation}°)". It is applied on top of the turned image (Cropper `rotation` prop and `renderImage`). |
| CS-03 rotation text | "Rotation (90°)" | next to the buttons: "Turned {quarterTurns × 90}°" |
| CS-03 Reset | crop, zoom, rotation | also sets `quarterTurns` to 0 |
| CS-03 renderImage input | original `HTMLImageElement` | the turned source image (the same one the cropper shows) |
| New helper (page file) | — | `turnImage(image: HTMLImageElement, quarterTurns: number): Promise<Blob>` (canvas: width / height swap for odd turns, translate to center, rotate, drawImage, toBlob PNG). Error → "Could not process this image." |
| Object URLs | source + result | source + turned source + result, all revoked when replaced and on unmount |

## Test Cases

- TC-05 stays as is (now expected to PASS). TC-04, TC-06, TC-07 are re-run for regressions. TC-01, TC-02 re-run.
- TC-11 (new, browser): 800×600 loaded, Original, zoom 1. Click "Rotate right 90°" 4 times. Expected: the text reads "Turned 90°", "Turned 180°", "Turned 270°", "Turned 0°". After 2 clicks W/H read 800 × 600 and the image is upside down. After 4 clicks the image is back to normal.

## Fix counter

- TC-05: Sonnet fix try 1/2 (counter reset by spec v2).

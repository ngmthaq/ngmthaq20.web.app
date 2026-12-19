# R-03 Crop library: react-image-crop vs react-easy-crop vs plain canvas

Status: complete (one gap noted under react-easy-crop)
Date: 2026-12-19
Stack: React 19 + Vite 7 + TypeScript + react-bootstrap

## Sources
1. npm registry, react-image-crop latest: https://registry.npmjs.org/react-image-crop/latest
2. npm registry, react-easy-crop latest: https://registry.npmjs.org/react-easy-crop/latest
3. react-image-crop README: https://github.com/DominicTobias/react-image-crop
4. react-image-crop demo canvasPreview: https://raw.githubusercontent.com/DominicTobias/react-image-crop/master/src/demo/canvasPreview.ts
5. react-easy-crop README: https://github.com/ValentinH/react-easy-crop
6. Bundle size: https://bundlephobia.com/api/size?package=react-image-crop@11.1.2&record=true and https://bundlephobia.com/api/size?package=react-easy-crop@6.2.5&record=true
7. MDN HTMLCanvasElement.toBlob: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob
8. MDN browser-compat-data (toBlob, webp type): https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/HTMLCanvasElement.json
9. Caniuse, toBlob type image/webp: https://caniuse.com/mdn-api_htmlcanvaselement_toblob_type_parameter_webp
10. WebKit bug on WebP canvas export: https://bugs.webkit.org/show_bug.cgi?id=226950

## 1. react-image-crop
- Latest: 11.1.2, license ISC.
- Peer: `react >=16.13.1`, so React 19 is inside the range. No runtime dependencies. [1]
- Size: about 4.6 kB gzip, 15.5 kB minified, 0 deps. [6]
- Entry: ESM `dist/index.js`, UMD `dist/index.umd.cjs`. [1]
- ReactCrop props (from README) [3]:
  - `crop` (PixelCrop or PercentCrop, controlled), `onChange(crop, percentCrop)` fires while dragging, `onComplete(crop, percentCrop)` fires after drag/resize/nudge.
  - `aspect?: number` (omit for free form), `minWidth/minHeight/maxWidth/maxHeight`.
  - `keepSelection`, `disabled`, `locked`, `ruleOfThirds` (default false), `circularCrop` (default false), `renderSelectionAddon`, `onDragStart`, `onDragEnd`, `className`, `style`.
- PixelCrop vs PercentCrop: `crop` is in px; `percentCrop` is in %. The `Crop` type has `unit: 'px' | '%'`, `x`, `y`, `width`, `height`. Percent crops keep their position when the media resizes. The README does not define the types formally. [3]
- Helpers: `centerCrop(crop, width, height)` and `makeAspectCrop(crop, aspect, width, height)`. The README does not document these signatures; they are inferred from usage. [3]
- canvasPreview demo: `canvasPreview(image: HTMLImageElement, canvas: HTMLCanvasElement, crop: PixelCrop, scale = 1, rotate = 0)`, in `src/demo/canvasPreview.ts`. [4]
  - Multiplies canvas size by `window.devicePixelRatio`.
  - Transform order: translate by -crop origin, translate to image center, rotate, scale, translate back by -center, then draw image at (0,0).
  - The README does not mention canvasPreview; the function was read from the demo file. [3][4]

## 2. react-easy-crop
- Latest: 6.2.5, license MIT.
- Peer: `react >=16.4.0`, `react-dom >=16.4.0`, `@types/react` optional. Covers React 19. [2]
- One dependency: `normalize-wheel ^1.0.1`. [2]
- Size: about 7.2 kB gzip, 25 kB minified, 1 dep. [6]
- Cropper props (from README) [5]:
  - `image` (or `video`), `crop: {x, y}` (required, position), `zoom` (default 1, range `minZoom` 1 to `maxZoom` 3), `rotation` in degrees (default 0), `aspect` (default 4/3), `cropShape: 'rect' | 'round'`, `showGrid` (default true).
  - `onCropChange`, `onCropComplete(croppedArea, croppedAreaPixels)` fires when the user stops moving or zooming; `onCropAreaChange(...)` fires on every interaction.
- `croppedAreaPixels`: `{x, y, width, height}` in integer px of the source image, the top-left corner and size of the crop. `croppedArea` gives the same as percentages. [5]
- getCroppedImg with rotation: the planned path `demo/src/utils/cropImage.ts` returned 404 from GitHub, and the README has no getCroppedImg example. So I could not verify the library's own rotation helper. The usual pattern (not verified from source) is: draw the rotated image on a canvas sized to the rotated bounding box, then copy the `croppedAreaPixels` rectangle out. Check this against the repo before relying on it.

## 3. Plain canvas (no library)
Derived from standard canvas 2D math. The MDN links are for the API; the formulas below are my derivation and were not read from a page.

- Rotated bounding box for angle θ (radians), image W x H:
  - `outW = ceil(|W cosθ| + |H sinθ|)`
  - `outH = ceil(|W sinθ| + |H cosθ|)`
- Rotate about the center:
  ```
  ctx.translate(outW/2, outH/2)
  ctx.rotate(θ)
  ctx.drawImage(img, -W/2, -H/2, W, H)
  ```
- 90° steps: swap width and height for 90/270. No bounding-box math is needed.
- Flip horizontal: `ctx.translate(outW, 0); ctx.scale(-1, 1)` before drawing. Vertical is the same with y.
- Crop: draw the source into an offscreen canvas (rotated and flipped), then copy the rect with the 9-argument form:
  `ctx.drawImage(src, sx, sy, sw, sh, 0, 0, dw, dh)`
  `dw, dh` set the output size, so this also does resize. Use `imageSmoothingQuality = 'high'` when scaling down.
- Output: `canvas.toBlob(cb, mime, quality)`.

## 4. Exporting from canvas
- `toBlob(callback, type?, quality?)`. The callback gets a `Blob` or `null`. [7]
- `quality` (0 to 1) applies only to `image/jpeg` and `image/webp`. Out of range or missing uses the browser default. [7]
- If `type` is missing or unsupported, the output falls back to `image/png`. [7]
- Always check `blob.type` after export, since it can silently be PNG.
- Browser support, toBlob itself: Chrome 50, Safari 11. [8]
- WebP output (`type = 'image/webp'`): caniuse lists it as NOT supported on desktop Safari (latest listed 27.4) or on iOS Safari (latest listed 27.3). Technology Preview status is unknown. MDN BCD also marks webp as unsupported for Safari. WebKit bug 226950 is about this and appears open. [9][8][10]
  - A 2020 blog claimed Safari 14 added it; that conflicts with the tables, so I weighted the tables. Not resolved here.
  - Practical result: on Safari, WebP export falls back to PNG. Detect it at runtime and offer JPEG or PNG instead.
  - A 1x1 canvas check (`toDataURL('image/webp')` starts with `data:image/webp`) also works.

## Recommendation
For a small, React-19-safe setup:

- Use **react-easy-crop** (MIT, about 7 kB gzip, one dep, peer covers React 19). It already gives zoom and rotation, and `croppedAreaPixels` is the input to the export step.
- Write the export yourself in about 40 lines of canvas code: the rotate (bounding box), flip, crop, and resize math from section 3, then `toBlob`.
- Export format: offer PNG and JPEG (with a quality slider). Offer WebP only when the runtime check passes, since Safari cannot export it.
- If you want zero dependencies, plain canvas with a range input for rotation and a custom overlay also works, but the drag-to-crop UI is the part a library saves the most time on.
- Choose react-image-crop only if you need percent-based crops or helpers like `centerCrop` and `makeAspectCrop`. It has no built-in rotation UI.

Open gaps: react-easy-crop's own getCroppedImg source was not reachable (404). The canvasPreview function was read from the react-image-crop demo, not from the README.

# R-02 Background removal libraries (browser-only)

Status: complete (release dates for all three packages could not be read; see Not Found)
Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-19-image-tools-resize-crop-remove-bg/research/R-02-bg-removal-libraries.md

Question: which free, in-browser library can remove the background from any image (not only people), for a static React 19 + Vite 7 site on Firebase Hosting?

## Summary table

| Option | Latest version (npm) | License | Model / bundle size | Subjects | Verdict |
|---|---|---|---|---|---|
| @imgly/background-removal | 1.7.0 [1][2] | "SEE LICENSE IN LICENSE.md" = AGPL-3.0 [2][3] | small ~40 MB, medium ~80 MB (default) [4] | any object | Easiest API, but AGPL and models fetched from IMG.LY domain by default |
| @huggingface/transformers + onnx-community/BiRefNet_lite | 4.3.2 [5] | Library Apache-2.0 [5]; model MIT tag [7] | not stated | any object (general DIS model) | Best license fit for a free site, more setup |
| @huggingface/transformers + Xenova/modnet | 4.3.2 [5] | Model apache-2.0 [8] | not stated | portraits / people mainly | Permissive, but people-focused |
| briaai/RMBG-1.4 | n/a | CC non-commercial, commercial needs agreement [6] | 44.1M params, F32 safetensors [6] | any object | Avoid |
| @mediapipe/tasks-vision (ImageSegmenter) | 1.5.0 [9] | Apache-2.0 [9][10] | not stated | people models; DeepLab-V3 = 20 PASCAL classes + background [11] | Poor for arbitrary objects |

## 1. @imgly/background-removal

- Version: 1.7.0 is `latest` on npm; `next` is 1.6.0-rc.0 [1]. Peer dep `onnxruntime-web` 1.21.0 (in the npm package.json) [1]. Publish date not read.
- License: npm `license` field is "SEE LICENSE IN LICENSE.md" [1]. The LICENSE file is the full GNU AGPL v3 text [3]. README: "The software is free for use under the AGPL License. Please contact support@img.ly for questions about other licensing options." [2][4]
  - What it means for a public personal site: AGPL-3.0 is copyleft. Using the unmodified library in a site does not by itself publish your site code, but the AGPL network clause (section 13) applies to modified versions. Shipping the library inside a React app is likely to make the app a combined work that must be AGPL too. Ask a lawyer before relying on this; this is not legal advice. A commercial license is available from IMG.LY (support@img.ly) [4].
- API (from README in jsDelivr 1.7.0 copy) [4]:
  - `removeBackground(input, config?)` returns `Promise<Blob>` (PNG by default). Default export; the examples also name it `imglyRemoveBackground`. Also a `preload(config)` export [4].
  - Input: `ImageData | ArrayBuffer | Uint8Array | Blob | URL | string` [4].
  - Config: `publicPath: string` (default `https://staticimgly.com/${PACKAGE_NAME}-data/${PACKAGE_VERSION}/dist/`), `debug: boolean`, `device: 'cpu' | 'gpu'` (gpu uses WebGPU if available), `model: 'isnet' | 'isnet_fp16' | 'isnet_quint8'` (default `isnet_fp16`), `output.format: 'image/png' | 'image/jpeg' | 'image/webp'` (default png), `output.quality: number` (default 0.8), `output.type: 'foreground' | 'background' | 'mask'` (default foreground), `progress: (key, current, total) => void`, `fetchArgs` (passed to fetch) [4].
- Model loading: WASM and ONNX files are fetched from the IMG.LY static domain on first run and cached. Self-hosting by copying `dist/` files and setting `publicPath` is recommended for production [4][12].
- Download size: small ~40 MB (quantized), medium ~80 MB (default) [4].
- Vite / COOP-COEP: README recommends `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` for SharedArrayBuffer performance [4]. With COEP require-corp, the cross-origin IMG.LY model fetch must send CORP/CORS headers, or you must self-host the model. Not confirmed by a source; test it.
- Vite gotcha: one reported production-only resolution error came from excluding the package in `optimizeDeps` and marking it external; the fix was to remove that config and install `onnxruntime-web` as a peer [12]. Only NextJS 15 is named in the README; Vite not mentioned [4].
- Quality: "any object" is the model's scope (ISNet). Not a people-only model. No benchmark read.

## 2. @huggingface/transformers (transformers.js v3/v4)

- npm: `latest` 4.3.2, `next` 4.4.0-next.1 [5]. License: Apache-2.0 [5]. Publish date not read.
- Pipeline (official docs) [13][14]:
  ```js
  import { pipeline } from '@huggingface/transformers';
  const segmenter = await pipeline('background-removal', 'Xenova/modnet');
  const output = await segmenter(url); // RawImage, channels: 4 (RGBA)
  ```
  The docs say the return is `RawImage` with `channels: 4`; they do not say explicitly that the alpha channel is the mask [14]. Default model for the task is not named in the docs [14].
- Model loading: Hugging Face Hub by default, cached in the browser Cache API. Default is a quantized (q8-style) model in browser [13].
- WebGPU: `{ device: 'webgpu' }` as pipeline option. Docs say WebGPU is experimental; about 85% global support as of March 2026; falls back to WASM when not available. [15]
- Vite: onnxruntime-web WASM files must be served. Common practice is `optimizeDeps.exclude: ['@huggingface/transformers']`. Not verified in the sources read here.
- Model licenses and sizes:
  - `onnx-community/BiRefNet_lite` (MIT tag) [7]. Base model ZhengPeng7/BiRefNet_lite also MIT tag [16]. General dichotomous segmentation, trained on DIS-TR [16]. Pipeline example uses `'onnx-community/BiRefNet_lite-ONNX'` and AutoModel uses `'onnx-community/BiRefNet_lite'` [7]; check which ID is current before use. Size not stated.
  - `Xenova/modnet` (Apache-2.0 tag) [8]. Size not stated. MODNet is a portrait matting model, so people-focused.
  - `briaai/RMBG-1.4`: license tag `bria-rmbg-1.4`; "released under a Creative Commons license for non-commercial use"; commercial use needs agreement with BRIA. 44.1M params, F32 safetensors [6]. Avoid. Also its usage needs `trust_remote_code` in the Python example [6].

## 3. @mediapipe/tasks-vision (MediaPipe Image Segmenter)

- npm: `latest` 1.5.0, `nightly` 1.5.0-rc.20261218 [9]. License: Apache-2.0 [9]; repo LICENSE is Apache License 2.0 [10]. Publish date not read.
- API [11]:
  ```js
  import { ImageSegmenter } from "@mediapipe/tasks-vision";
  const segmenter = await ImageSegmenter.createFromOptions(fileset, {
    baseOptions: { modelAssetPath: "deeplab_v3.tflite", delegate: "GPU" },
    runningMode: "IMAGE",
    outputCategoryMask: true,
  });
  ```
  FilesetResolver (for the WASM files) is not covered in the page read [11]; the WASM CDN URL was not read either.
- Models [11]:
  - SelfieSegmenter (256x256 / 144x256, float16): person vs background only.
  - HairSegmenter (512x512): hair only.
  - SelfieMulticlass (256x256, float32): hair, skin, clothes, accessories.
  - DeepLab-V3 (257x257, float32): general purpose; 20 PASCAL classes plus background (person, cat, dog, potted plant, ...).
- Model sizes and model license: not stated on the pages read [11].
- Quality for non-person images: weak. DeepLab-V3 only covers a fixed set of classes, and the output is a category mask, not an alpha matte, so edges are coarse. You would have to build the cutout yourself.

## Ranking for this use case (free personal site, any image type, simple setup)

1. **transformers.js + onnx-community/BiRefNet_lite** — best license fit (Apache-2.0 library, MIT model), general-object scope, and no AGPL. Cost: more setup (ONNX/WASM serving, bigger first download, size not confirmed) and an ID to verify.
2. **@imgly/background-removal** — simplest API and good quality for any object, but AGPL-3.0 makes a public site a legal question, and the default model host is a third party (IMG.LY). Fine if you accept AGPL or buy a license; self-host the model files to control the download.
3. **transformers.js + Xenova/modnet** — permissive, but portrait-focused; poor for product or object photos.
4. **MediaPipe ImageSegmenter** — Apache-2.0, but not designed for arbitrary objects and no alpha matte.
5. **RMBG-1.4** — exclude (non-commercial model license).

## Not Found

- Release (publish) dates for all three npm packages: the npm registry JSON was truncated before the `time` object. Not verified.
- Model file sizes for BiRefNet_lite, MODNet, and MediaPipe models: not stated on the pages read.
- MediaPipe WASM CDN URL and FilesetResolver usage: the page read did not include them.
- COEP require-corp behavior with the IMG.LY CDN: no source found.
- Vite-specific setup for @imgly or transformers.js: no official Vite guide read.

## Sources

[1] https://registry.npmjs.org/@imgly/background-removal/latest (version 1.7.0, license field, deps)
[2] https://registry.npmjs.org/@imgly/background-removal (dist-tags latest 1.7.0, next 1.6.0-rc.0)
[3] https://raw.githubusercontent.com/imgly/background-removal-js/main/LICENSE.md (GNU AGPL v3)
[4] https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/README.md (API, config, sizes, COOP/COEP)
[5] https://registry.npmjs.org/@huggingface/transformers/latest (4.3.2, Apache-2.0); dist-tags at https://registry.npmjs.org/@huggingface/transformers
[6] https://huggingface.co/briaai/RMBG-1.4
[7] https://huggingface.co/onnx-community/BiRefNet_lite
[8] https://huggingface.co/Xenova/modnet
[9] https://registry.npmjs.org/@mediapipe/tasks-vision/latest (1.5.0, Apache-2.0)
[10] https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE
[11] https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter/web_js and https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter
[12] https://www.npmjs.com/package/@imgly/background-removal (via search; Vite optimizeDeps issue report: https://restato.github.io/blog/fixing-imgly-background-removal-module-error)
[13] https://huggingface.co/docs/transformers.js/en/pipelines
[14] https://huggingface.co/docs/transformers.js/en/api/pipelines (BackgroundRemovalPipeline)
[15] https://huggingface.co/docs/transformers.js/en/guides/webgpu
[16] https://huggingface.co/ZhengPeng7/BiRefNet_lite

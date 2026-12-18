# Title: Plan — Firebase Hosting, Firestore resume, admin portal

- Classification: feature
- Description: Swap GitHub Pages and Apps Script for Firebase Hosting, Firestore and Firebase Auth. Add an `/admin` page that edits the resume.
- Approved: 2026-12-18. Browser runner allowed for TC-04..09 (after the user sets up Firebase and `.env.local`).
- Spec v2 approved 2026-12-18: deploy with GitHub Actions instead of a `yarn deploy` script.

## Changes from v1

| ID | Before (v1) | After (v2) |
|---|---|---|
| CS-05 | `package.json` script `"deploy": "yarn build && firebase deploy …"` | No deploy script. Keep the rest: add `firebase`, add the `firebase-tools` devDependency, remove `dotenv`, delete `deploy.cjs`. |
| CS-17 (new) | — | `.github/workflows/deploy.yml`. Runs on a push to `main`, plus a manual run (`workflow_dispatch`). Settings: `concurrency: deploy` and `permissions: contents: read`. Steps: `actions/checkout@v4` → `actions/setup-node@v4` (Node 22, yarn cache) → `yarn install --frozen-lockfile` → `yarn build`, with the 6 `VITE_FIREBASE_*` values taken from repo Variables (`vars.*`) → `google-github-actions/auth@v2` with `credentials_json: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}` → `yarn firebase deploy --only hosting:app,firestore --project ngmthaq-3958e --non-interactive`. |
| CS-16 | README "Deploy" section about `yarn deploy` | README "GitHub Actions setup" section. Service account: create one in GCP with the needed roles (confirmed by R-03). Secret: add its JSON key as the repo secret `FIREBASE_SERVICE_ACCOUNT`. Variables: add the 6 `VITE_FIREBASE_*` repo variables. Deploy: push to `main`. |
| FR-1 | `yarn deploy` deploys | A push to `main`, or a manual run, deploys Hosting (site `ngmthaq20`) and the Firestore rules. |
| TC-10 (new, check) | — | Parse `.github/workflows/deploy.yml` as YAML; it has the jobs and steps listed in CS-17, and `package.json` has no `deploy` script. Expected: valid. |

Small fix (no approval needed, from R-03): CS-17 uses `actions/checkout@v7`, `actions/setup-node@v7`, `google-github-actions/auth@v3`. CS-16 service-account roles: Firebase Hosting Admin (`roles/firebasehosting.admin`), API Keys Viewer (`roles/serviceusage.apiKeysViewer`), Service Usage Consumer (`roles/serviceusage.serviceUsageConsumer`), Firebase Rules Admin (`roles/firebaserules.admin`), Cloud Datastore Index Admin (`roles/datastore.indexAdmin`). Service Account User is not needed — R-03 [1][2][3][5].

Small fix (review, no approval needed): CS-08 `normalizeResume` turns numbers and booleans into strings (`String(v)`), in string fields and string lists. The old Apps Script uses Sheets `getValues()`, which can return numbers (phone, duration, date).

Small fix (no approval needed): CS-17 uses Node 24 (`node-version: 24`), because `firebase` 13.5.1 needs node >= 24.12. CS-05 note: the developer also renamed `package.json` `name` to `ngmthaq20.web.app`.

Risks added: the service-account roles must be checked (R-03); this folder has no GitHub remote yet; pull-request preview channels are not included.

---

## Context

- Deploy today force-pushes `dist/` to `ngmthaq.github.io` (`deploy.cjs`). The resume loads JSON from an Apps Script URL (`VITE_GG_SHEET_PROFILE_URL`, `resume/index.lazy.tsx:63`). The data is edited in Google Sheets. (R-01)
- The goal: the same app on `ngmthaq20.web.app`, the resume in Firestore `resume/main`, and an admin login that edits it.

## Approach Summary / Goal

- One Firebase module (`src/helpers/firebase.ts`) and one resume data module (`src/helpers/resume.ts`). The resume module holds the types, the read and save calls, and the import mapping. Both pages use it.
- The admin page is `/#/admin` with email + password login. It has tabs with forms for each section. Import JSON fills the editor, and **Save** writes the whole resume as one document.
- Security comes from the Firestore rules: anyone can read the resume, and only `admins/{uid}` accounts can write it (R-02 [3]).

## Functional Requirements

- FR-1: `yarn deploy` builds the app and deploys Hosting (site `ngmthaq20`) plus the Firestore rules to project `ngmthaq-3958e`.
- FR-2: `/#/resume` reads `resume/main` from Firestore. It shows an error message, never a spinner that runs forever.
- FR-3: `/#/admin` asks for an email and password. Wrong login details show a message. There is a sign-out button.
- FR-4: A signed-in admin can edit every resume field, add, remove or move rows in each list, and save.
- FR-5: Import JSON accepts the old Apps Script JSON (with the typo field names) and the new shape. Export JSON shows the current data.
- FR-6: Only an account with a doc at `admins/{uid}` can write. Other accounts see "This account is not an admin."

## Non-Functional Requirements

- No secrets in the repo. The Firebase web config comes from `VITE_FIREBASE_*` env keys. These keys are safe to ship in the client (R-02 [5]).
- The resume stays one document, far below the 1 MiB limit (R-02 [6]).
- Follow `CODING_CONVENTIONS.md`: Prettier style, import order, `Route` / `RouteComponent`, react-bootstrap.

## Files in Scope

- Create: `firebase.json`, `.firebaserc`, `firestore.rules`, `firestore.indexes.json`, `src/vite-env.d.ts`, `src/helpers/firebase.ts`, `src/helpers/resume.ts`, `src/pages/admin/index.lazy.tsx`, `src/pages/admin/-components/{LoginForm,ResumeEditor,ListEditor,JsonTools}.tsx`
- Modify: `package.json`, `yarn.lock`, `.env.example`, `.gitignore`, `src/pages/resume/index.lazy.tsx`, `index.html`, `README.md`, `src/router/routeTree.gen.ts` (generated)
- Delete: `deploy.cjs`

## Code Spec

- Spec version: v1

| ID | File | Action | Signature / Shape | Data Flow | Error Handling |
|---|---|---|---|---|---|
| CS-01 | `firebase.json` | create | `hosting: { target: 'app', public: 'dist', ignore: [firebase.json, **/.*, **/node_modules/**], rewrites: [** → /index.html], headers: /assets/** → Cache-Control `public, max-age=31536000, immutable`; /index.html → `no-cache` }`, `firestore: { rules: 'firestore.rules', indexes: 'firestore.indexes.json' }` | Hosting target, not the `site` key — R-02 [2] | — |
| CS-02 | `.firebaserc` | create | `{ projects: { default: 'ngmthaq-3958e' }, targets: { 'ngmthaq-3958e': { hosting: { app: ['ngmthaq20'] } } } }` | Same as what `firebase target:apply hosting app ngmthaq20` writes — R-02 [2] | — |
| CS-03 | `firestore.rules` | create | `rules_version = '2'`. `isAdmin()` = `request.auth != null && exists(/databases/$(database)/documents/admins/$(request.auth.uid))`. `match /resume/{id}`: read true, write if isAdmin(). `match /admins/{uid}`: read if `request.auth.uid == uid`, write false. Everything else is denied. | R-02 [3] | — |
| CS-04 | `firestore.indexes.json` | create | `{ "indexes": [], "fieldOverrides": [] }` | — | — |
| CS-05 | `package.json` / `deploy.cjs` | modify / delete | add the `firebase` dependency (latest) and the `firebase-tools` devDependency (latest); remove `dotenv`; add the script `"deploy": "yarn build && firebase deploy --only hosting:app,firestore"`; delete `deploy.cjs` | Use `yarn add`, so `yarn.lock` is updated — R-02 [1], [4] | — |
| CS-06 | `.env.example`, `src/vite-env.d.ts`, `.gitignore` | modify / create | Env keys: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` (empty values); remove the 2 old keys. `vite-env.d.ts` adds `/// <reference types="vite/client" />` and an `ImportMetaEnv` with those 6 `readonly string` keys. `.gitignore` adds `.firebase/`. | — | — |
| CS-07 | `src/helpers/firebase.ts` | create | `export const app`, `export const db = getFirestore(app)`, `export const auth = getAuth(app)` | `initializeApp({ apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId })` from `import.meta.env` — R-02 [1] | — |
| CS-08 | `src/helpers/resume.ts` | create | Types: `WorkExperience {company, duration, position}`, `Award {title, issuer, date}`, `Education {school, duration, degree, descriptions: string[]}`, `Project {name, role, company, duration, description[], keyFeatures[], technologies[]}`, `ResumeInfo {jobTitle, gender, email, phone, name, englishName, github, linkedin, generalInformations[], workExperiences[], awardsAndCertificates[], educations[], projects[]}`. Functions: `emptyResume(): ResumeInfo`; `normalizeResume(raw: unknown): ResumeInfo`; `getResume(): Promise<ResumeInfo \| null>`; `saveResume(info: ResumeInfo): Promise<void>` | normalize: missing string → `''`, missing array → `[]`; `awardsAndCertificates ?? awardsAndcertificates`; for each education, `descriptions ?? descrioptions`; drop unknown keys. get: `getDoc(doc(db, 'resume', 'main'))`, return null when the doc does not exist, else normalize. save: `setDoc(ref, { ...normalizeResume(info), updatedAt: serverTimestamp() })` — R-01, R-02 [1] | normalize: raw is not a plain object → `throw new Error('Resume JSON must be an object.')`. get / save: Firebase errors go up to the caller unchanged. |
| CS-09 | `src/pages/resume/index.lazy.tsx` | modify | Remove the local types and `fetch`; use `getResume()` and the types from CS-08; use the new field names. State: `'loading' \| 'error' \| 'empty' \| ResumeInfo`. Render output is otherwise unchanged. | R-01 (fetch at :61-75) | Rejection → `<Alert variant='danger'>Could not load the resume. Please try again later.</Alert>`; null → muted "The resume is not published yet." |
| CS-10 | `src/pages/admin/index.lazy.tsx` | create | `createLazyFileRoute('/admin/')`; `RouteComponent` | `onAuthStateChanged(auth)` → states loading (Spinner) / signed out (`<LoginForm/>`) / signed in (header with the email, a "View resume" link to `/#/resume` in a new tab, a "Sign out" button → `signOut(auth)`, and `<ResumeEditor/>`). Sets `document.title = 'Resume Admin'`. Not added to the home tool list. | — |
| CS-11 | `src/pages/admin/-components/LoginForm.tsx` | create | `LoginForm(): JSX` with email, password, and a "Sign in" button (disabled while busy) | `signInWithEmailAndPassword(auth, email, password)` — R-02 [1] | `auth/invalid-credential`, `auth/wrong-password` or `auth/user-not-found` → "Wrong email or password."; `auth/too-many-requests` → "Too many tries. Please wait and try again."; other → "Sign in failed: {message}" |
| CS-12 | `src/pages/admin/-components/ListEditor.tsx` | create | `ListEditor<T>({ items: T[], onChange(items: T[]), newItem(): T, renderItem(item: T, update(item: T)): ReactNode, itemLabel(item: T, index): string })` | Each row is a Card with its label and buttons ↑ ↓ ✕. An "Add" button at the bottom appends `newItem()`. | ↑ is disabled on the first row, ↓ on the last |
| CS-13 | `src/pages/admin/-components/ResumeEditor.tsx` | create | `ResumeEditor(): JSX` | On mount, `getResume()` (null → `emptyResume()`). react-bootstrap `Tabs`: Profile (8 string fields as `Form.Control`); General (string list as a textarea, one item per line); Work, Projects, Awards, Education (each a `ListEditor` with that type's fields; string arrays use a one-item-per-line textarea and drop empty lines); Import / Export (`<JsonTools/>`). A sticky top bar has "Save" (disabled while saving or when nothing changed) and an "Unsaved changes" badge. Save → `saveResume(state)`. | Load error → Alert "Could not load the resume: {message}" plus a Retry button. Save `permission-denied` → "This account is not an admin."; other → "Save failed: {message}". Success → Alert "Saved." |
| CS-14 | `src/pages/admin/-components/JsonTools.tsx` | create | `JsonTools({ value: ResumeInfo, onImport(info: ResumeInfo) })` | Import: textarea + "Load into editor" → `JSON.parse` → `normalizeResume` → `onImport` + info "Loaded. Check the tabs, then click Save." Export: read-only textarea `JSON.stringify(value, null, 2)` + "Copy" (`copyToClipboard`, `src/helpers/copy.ts`, R-01) | Parse error → "Invalid JSON: {message}"; normalize error → its message |
| CS-15 | `index.html` | modify | Replace the origin `https://ngmthaq.github.io` with `https://ngmthaq20.web.app` (same paths); favicon `href="/favicon.png"` | R-01 §6 | — |
| CS-16 | `README.md` | modify | Replace the Vite template text. New sections: Setup, Firebase setup (once), Deploy. Firebase setup: enable email/password; create your user; turn off client sign-up; create the site with `firebase hosting:sites:create ngmthaq20`; add the doc `admins/<uid>`; fill `.env.local`. | — | — |

### Conventions for this spec

- `-components/` is skipped by the router (`routeFileIgnorePrefix: '-'`, R-01).
- No new UI library and no global state.
- Do not hand-edit `routeTree.gen.ts`. `yarn build` regenerates it.

## Test Cases

| ID | Covers | Type | Preconditions | Steps / Input | Expected Result |
|---|---|---|---|---|---|
| TC-01 | all CS | check | deps installed | `yarn build` | exit 0; `routeTree.gen.ts` has `/admin/` |
| TC-02 | all CS | check | — | `npx eslint .` (no fix) | 0 errors |
| TC-03 | CS-01..06 | check | — | Parse `firebase.json`, `.firebaserc`, `firestore.indexes.json` as JSON; `grep -rn "VITE_GG_SHEET\|VITE_WEB_GH_TOKEN\|deploy.cjs\|ngmthaq.github.io" --exclude-dir={node_modules,ccs-runs,graphify-out,docs,.git} .` | All valid; grep finds no matches |
| TC-04 | CS-09, FR-2 | browser (manual) | `yarn dev`, `.env.local` filled, no `resume/main` yet | Open `/#/resume` | "The resume is not published yet." (no endless spinner) |
| TC-05 | CS-10, CS-11, FR-3 | browser (manual) | dev server | Open `/#/admin`; enter wrong@example.com / wrong | Login form shows; then "Wrong email or password." |
| TC-06 | CS-13, CS-14, FR-4, FR-5 | browser (manual) | admin user signed in by the user | Import tab → paste an old-format JSON (with `descrioptions`, `awardsAndcertificates`) → Load → check the Education and Awards tabs → Save | Data shows in the tabs; "Saved." |
| TC-07 | CS-09, FR-2 | browser (manual) | after TC-06 | Open `/#/resume` | Every section shows the imported data, and the education descriptions show |
| TC-08 | CS-12, FR-4 | browser (manual) | signed in | Work tab: Add a row, fill it, move it ↑, remove another row, Save, reload | The order and content stay after the reload |
| TC-09 | CS-03, FR-6 | browser (manual) | signed in as a user without an `admins` doc | Edit a field → Save | "This account is not an admin." |

- Test command(s): runner (Haiku) `yarn build`, `npx eslint .`; browser runner (Opus) manual.

## Reuse

- `copyToClipboard` from `src/helpers/copy.ts` (R-01).
- `<Alert variant='danger'>` and the textarea style from `src/pages/_tools/json-viewer/index.lazy.tsx` (R-01).

## References

| ID | Question | File | Key links |
|---|---|---|---|
| R-01 | Routing, resume page, env, tooling | `research/R-01-codebase-routing-resume.md` | `src/pages/resume/index.lazy.tsx:61-75`, `src/pages/index.tsx:12-38`, `vite.config.ts:7-15` |
| R-02 | Firebase SDK, Hosting config, rules, deploy, limits | `research/R-02-firebase-docs.md` | firebase.google.com/docs/hosting/full-config, /hosting/multisites, /firestore/security/rules-conditions, /projects/api-keys, /firestore/quotas |

## Verification

- The runner does TC-01..03 and saves the output to `evidence/`. The browser runner does TC-04..09 after the user sets up Firebase and `.env.local`.
- `firebase deploy` runs only after the ship stage, and only with the user's "yes". It needs `firebase login` (the user runs it).

## Risks & Assumptions

- Client sign-up is on by default. Anyone could create an account, but the rules still block writes. Turn sign-up off in the console anyway (it is in the README).
- The `ngmthaq20` site must exist in project `ngmthaq-3958e` (`firebase hosting:sites:create ngmthaq20`). If the ID is taken, change the target.
- Latest `firebase` SDK version (13.x per R-02). The exact sign-up toggle label is not confirmed (R-02 gap).
- TC-04..09 need the user's real `.env.local` and Firebase setup. The agent never reads `.env.local`.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute

## Task List

| # | Status | Task | Responsible Role (model) | Spec / TC IDs | Dependencies | Acceptance Criteria | Skills |
|---|---|---|---|---|---|---|---|
| 1 | TODO | Firebase config, rules, package.json, env, `deploy.cjs` removal, `index.html`, README | developer (sonnet) | CS-01..07, CS-15, CS-16 | none | matches CS rows | `guides/CLEAN_CODE/ENTRY_POINT.md` |
| 2 | TODO | `resume.ts` + resume page | developer (sonnet) | CS-08, CS-09 | 1 | matches CS rows | `guides/CLEAN_CODE/ENTRY_POINT.md` |
| 3 | TODO | Admin page + components | developer (sonnet) | CS-10..14 | 2 | matches CS rows | `guides/CLEAN_CODE/ENTRY_POINT.md` |
| 4 | TODO | Run the CLI checks | runner (haiku) | TC-01..03 | 3 | every TC PASS | `shared/EVIDENCE.md` |
| 5 | TODO | Run the browser checks | browser-runner (opus) | TC-04..09 | 4 | every TC PASS | `shared/BROWSER_RULES.md` |

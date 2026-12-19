# R-02 — Research — Firestore resume pattern to copy for "my websites" links

- From: researcher (`party-mode-researcher`, haiku)
- Research ID: R-02
- Saved to: ccs-runs/2026-12-19-home-my-websites-links/research/R-02-firestore-pattern.md
- Date: 2026-12-19
- Status: complete — no web research needed (codebase only). No tests exist to report on beyond Q6.

## Question

- Copy the existing resume Firestore pattern for a "my websites" list (3 items, name + url) shown on `src/pages/index.tsx`.
- Q1 firebase.ts exports and config. Q2 resume.ts helpers, paths, validation, errors. Q3 resume page loading UI. Q4 admin login, ListEditor, save flow, fit for a websites editor. Q5 Firestore rules. Q6 tests. Q7 summary of the 2026-12-18 firebase-resume-admin run.

## Findings

### Q1 — `src/helpers/firebase.ts`

- Exports: `app` (L5), `db` (L14, `getFirestore(app)`), `auth` (L15, `getAuth(app)`).
- Config: `initializeApp({...})` at L5-12, each field from `import.meta.env.VITE_FIREBASE_*`: `API_KEY` (L6), `AUTH_DOMAIN` (L7), `PROJECT_ID` (L8), `STORAGE_BUCKET` (L9), `MESSAGING_SENDER_ID` (L10), `APP_ID` (L11). Six VITE vars, no hard-coded secrets.
- Import side: `firebase/app`, `firebase/auth`, `firebase/firestore` (L1-3). Installed `firebase` ^13.5.1 (`package.json:27`).

### Q2 — `src/helpers/resume.ts`

- Imports `doc, getDoc, serverTimestamp, setDoc` from `firebase/firestore` and `db` from `./firebase` (L1-3). Uses `getDoc` / `setDoc`. No `onSnapshot` (one-shot read/write).
- Doc path: collection `resume`, doc id `main` — `doc(db, 'resume', 'main')` at L144 and L149.
- Types: `WorkExperience` L5, `Award` L11, `Education` L17, `Project` L24, `ResumeInfo` L34 (fields: jobTitle, gender, email, phone, name, englishName, github, linkedin: string; generalInformations: string[]; workExperiences, awardsAndCertificates, educations, projects: object arrays).
- Signatures:
  - `export async function getResume(): Promise<ResumeInfo | null>` — L143-146. Returns `null` when `snapshot.exists()` is false, else `normalizeResume(snapshot.data())`.
  - `export async function saveResume(info: ResumeInfo): Promise<void>` — L148-153. `setDoc` (full overwrite, no merge) with `{...normalizeResume(info), updatedAt: serverTimestamp()}`.
  - `export function emptyResume(): ResumeInfo` — L69.
  - `export function normalizeResume(raw: unknown): ResumeInfo` — L87-127.
- Validation helpers (all private, not exported):
  - `isObject(value: unknown): value is Obj` — L52-53 (object, non-null, non-array).
  - `str(value: unknown): string` — L55-59 (string as-is; number/boolean -> String; else `''`).
  - `strList(value: unknown): string[]` — L61-64 (array; keeps string/number/boolean items as strings; else `[]`).
  - `objList<T>(value: unknown, map: (o: Obj) => T): T[]` — L66-67 (array; filters to objects then maps; else `[]`).
  - `normalizeResume` throws `new Error('Resume JSON must be an object.')` if the input is not an object (L88). Each field is coerced with the helpers above. Old misspelled keys are read as fallbacks (L106, L115).
- Error handling: none inside the helpers. Errors from Firestore and `normalizeResume` propagate to the caller as rejected promises. `saveResume` has no try/catch.
- Tip: `saveResume` writes only the normalized fields, so any extra key in the input is dropped.

### Q3 — `src/pages/resume/index.lazy.tsx` (read-side pattern)

- Route: `createLazyFileRoute('/resume/')` (L8-10). Imports `getResume` and `fillYears` (L5).
- Pattern: `useState<'loading' | 'error' | 'empty' | ResumeInfo>('loading')` (L13). `useEffect(() => { getResume().then(data => setInfo(data ?? 'empty')).catch(() => setInfo('error')); }, [])` (L19-23). Plain useEffect + useState, no react-query, no onSnapshot.
- Loading UI: `react-bootstrap` `Spinner animation='border' variant='primary'` plus `<p className='lead'>Loading Resume...</p>` (L29-38).
- Error UI: `<Alert variant='danger'>Could not load the resume. Please try again later.</Alert>` inside `Container` (L40-46).
- Empty UI: `<p className='text-muted'>The resume is not published yet.</p>` (L48-54). This is the `null` doc case.

### Q4 — Admin page

- Login gate (Firebase Auth): `src/pages/admin/index.lazy.tsx`.
  - `useState<User | null | 'loading'>('loading')` (L17). `return onAuthStateChanged(auth, setUser)` in useEffect (L19-22).
  - Spinner while loading (L24-30). `<LoginForm />` when `!user` (L32-37). Header with `user.email`, "View resume" link to `/#/resume` (L48-55), Sign out via `signOut(auth)` (L56-58). Renders `<ResumeEditor />` (L61).
- Login: `src/pages/admin/-components/LoginForm.tsx:34` calls `signInWithEmailAndPassword(auth, email, password)`.
- Editor: `src/pages/admin/-components/ResumeEditor.tsx`.
  - Single state object `data: ResumeInfo | null` (L80). `load()` = `getResume()` with `info ?? emptyResume()` (L87-97), `useEffect` runs it on mount (L99-101).
  - Loading: centered Spinner (L114-119). Load error: `Alert` with Retry button (L103-112).
  - `handleSave` (L129-146): `saveResume(data)`, then `setSuccess(true)`. Catch maps `FirebaseError` code `permission-denied` to `"This account is not an admin."` (L139-141), else `Save failed: …`.
  - Save button L151 (`onClick={handleSave}`, disabled when `!changed`). "Unsaved changes" badge (L154-156 area).
  - `update(patch: Partial<ResumeInfo>)` (L124-127) merges into the one object.
  - Tabs: `<Tabs defaultActiveKey='profile'>` at L162. Tabs: `profile` (L163), `general` (L173), `work` (L180), `projects` (L207), `awards` (L262), `education` (L289), `json` "Import / Export" (L321, uses `JsonTools`).
- ListEditor: `src/pages/admin/-components/ListEditor.tsx`.
  - Props type `ListEditorProps<T>` at L4-10: `items: T[]`, `onChange: (items: T[]) => void`, `newItem: () => T`, `renderItem: (item: T, update: (item: T) => void) => ReactNode`, `itemLabel: (item: T, index: number) => string`.
  - Component `export function ListEditor<T>(...)` at L12. Has move up/down, delete, and Add buttons (L26-68). Empty text "No items yet." (L65).
  - Example use: Work tab at `ResumeEditor.tsx:181-190` (`items={data.workExperiences}`, `onChange={workExperiences => update({ workExperiences })}`, `newItem={() => ({company:'',duration:'',position:''})}`).
- Fit for a "websites" editor: yes. A new Tab (for example `key='websites'`, title 'Websites') inside `Tabs` at `ResumeEditor.tsx:162` would fit, with `ListEditor` plus two `Form.Control` fields (name, url). Caveat: the editor keeps one `ResumeInfo` object and `saveResume` overwrites `resume/main`. A websites list would need its own state, its own load/save helpers, and its own doc (for example `home/websites`). It should not be added to `ResumeInfo`, or it would be lost on the next save if it is not in `normalizeResume`. The `changed` / `saved` JSON-diff logic (L122, L94, L135) would also need to cover it.

### Q5 — Firestore security rules

- `firestore.rules` (whole file, 19 lines):
  - `function isAdmin()` at L4-7: `return request.auth != null` / `&& exists(/databases/$(database)/documents/admins/$(request.auth.uid));`
  - Resume rule at L9-12:
    - `match /resume/{id} {`
    - `allow read: if true;`
    - `allow write: if isAdmin();`
  - Admins rule at L14-17: `allow read: if request.auth != null && request.auth.uid == uid;` and `allow write: if false;`
  - No other `match` block. Firestore default-deny covers any new collection (for example `home/websites`) until a rule is added.
- `firebase.json:18-21`: `"firestore": { "rules": "firestore.rules", "indexes": "firestore.indexes.json" }`.
- `firestore.indexes.json` (one line): `{ "indexes": [], "fieldOverrides": [] }`. No composite indexes.
- Rule to add for a new doc: a `match /<collection>/{id}` block with `allow read: if true; allow write: if isAdmin();`. Deploy is through `hosting:app,firestore` in CI (per the plan, see Q7).

### Q6 — Tests

- No test files in `src/` (count 0 for `*.test.*` / `*.spec.*`).
- No test framework in `package.json`: `grep` found no `vitest`, `jest`, or test script. Scripts are `dev`, `build` (`tsc -b && vite build`), `lint`, `format`, `preview`, `prepare` (`package.json:6-13`). `vite.config.ts` has no test config.
- Verification is therefore `yarn build` and `npx eslint .` (the plan's runner commands, `ccs-runs/2026-12-18-firebase-resume-admin/plan-2.md:103`). Browser checks are manual.

### Q7 — Key design decisions from `ccs-runs/2026-12-18-firebase-resume-admin/`

- Data doc: `resume/main` in Firestore (`plan-2.md:31`, CS-08 / CS-09). Read is public; write needs an admin.
- Rules: anyone can read `resume`; only `admins/{uid}` accounts can write. `admins` is read-only to its own uid and closed to writes (`plan-2.md:37`, CS-03).
- Admin auth: Firebase Auth email + password (`pipeline.md` Decisions table; `plan-2.md:46` FR-6). Non-admins see "This account is not an admin." (TC-09). Login sign-up is turned off in the console. Setup is manual: create the user and add the doc `admins/<uid>` (`plan-2.md:81`, CS-16).
- Read UI must never spin forever. It shows an error or the "not published yet" text (`plan-2.md:42`, FR-2).
- Deploy: GitHub Actions on push to `main` (Hosting site `ngmthaq20` and Firestore rules), replacing `yarn deploy` (plan-2 "Changes from v1", CS-17 / FR-1).

## Sources

- none (codebase-only research). Firebase version is from `package.json:27`.

## Not Found

- Tests: no test files, framework or test config exists (see Q6).
- Admin UI `ListEditor` props use the generic `T` type. No separate `.d.ts` exists.
- `src/pages/index.tsx` was not read for this research (the home page is covered by R-01).

## Open Questions

- none

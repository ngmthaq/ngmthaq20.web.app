# R-02 — Firebase docs (Hosting, Firestore, Auth) for SPA resume project

Research date: 2026-12-18. Project: `ngmthaq-3958e`. Stack: Vite 7, React 19, TypeScript, TanStack Router (client-side routes).

Status: complete (with noted gaps in section 3 and 4).

## 1. Versions and modular imports

- `firebase` (JS SDK) latest on npm: **13.5.1** (dist-tag latest). Source: `npm view firebase version` [1]. Official web setup page shows `npm install firebase` and the 13.x browser-module URL [2].
- `firebase-tools` (CLI) latest on npm: **16.0.1**. Source: `npm view firebase-tools version` [1].
- Modular imports (firebase/app, firebase/firestore, firebase/auth) [2][3][4]:
  - `import { initializeApp } from "firebase/app";`
  - `import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";`
  - `import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";`
  - `createUserWithEmailAndPassword` is also in `firebase/auth` [4].
- Vite gotchas (general practice, not from a cited page unless noted):
  - Firebase config in source is fine (section 5). If you move it to env vars, Vite only exposes variables prefixed `VITE_` via `import.meta.env` (Vite docs, not checked in this run).
  - Use one `initializeApp` per module (for example `src/lib/firebase.ts`) to avoid duplicate-app errors during HMR.
  - Firestore and Auth must be imported from the modular entry points above, not the compat (`firebase/compat/*`) entry points.
  - TanStack Router routes like `/admin` need the Hosting rewrite (section 2), or a hard refresh returns 404.

## 2. firebase.json, .firebaserc

Hosting SPA config, verbatim from the official full-config page [5]:

```json
{
  "hosting": {
    "public": "public",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{ "source": "**", "destination": "/index.html" }],
    "headers": [{
      "source": "**/*.@(jpg|jpeg|gif|png)",
      "headers": [{ "key": "Cache-Control", "value": "max-age=7200" }]
    }]
  }
}
```

- `public` is required. For this project use `"public": "dist"` (Vite default output).
- Default ignore list in the docs: `firebase.json`, `**/.*`, `**/node_modules/**` [5].
- Headers: each entry has `source` and a `headers` array of `key`/`value` pairs. Header rules apply before rewrites [5].
- Cache headers for Vite hashed assets (recommendation, not from the docs example): `dist/assets/**` is content-hashed, so it can be cached long, and `index.html` should not be cached long. Example:
  ```json
  {"source": "/assets/**", "headers": [{"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}]},
  {"source": "/index.html", "headers": [{"key": "Cache-Control", "value": "no-cache"}]}
  ```
- Non-default site: the docs do NOT use a `site` key in `firebase.json` [6]. They use a `target`:
  1. `firebase target:apply hosting app ngmthaq20` (writes `.firebaserc` targets mapping; the site ID is `ngmthaq20`, which gives `ngmthaq20.web.app`) [6].
  2. In `firebase.json`, add `"target": "app"` to the hosting config (single object is fine; an array is for multiple sites) [6].
  3. Deploy with `firebase deploy --only hosting:app` [6].
  - Default site: site ID equals the project ID (`ngmthaq-3958e.web.app`) [6]. Use the default site if `ngmthaq20` is not the project's hosting site ID.
- Firestore block (rules file and indexes file). The docs describe a `firestore` key in `firebase.json` with `rules` and `indexes` paths. Shape (from standard CLI config, not separately fetched in this run; verify with `firebase init firestore`):
  ```json
  "firestore": { "rules": "firestore.rules", "indexes": "firestore.indexes.json" }
  ```
- `.firebaserc` (default project alias). Written by `firebase init` or `firebase use`. Docs: the selected project gets the alias `default`, stored in `.firebaserc` [7]. Shape:
  ```json
  { "projects": { "default": "ngmthaq-3958e" }, "targets": {} }
  ```
  The `targets` key is filled by `firebase target:apply` (section 2 above) [6].

## 3. firestore.rules (rules_version = '2')

- `rules_version = '2';` must be the first line; the docs say version 2 is an explicit opt-in [8].
- Wrapper: `service cloud.firestore { match /databases/{database}/documents { ... } }` [8][9].
- `exists()` syntax with `$(database)` and `$(request.auth.uid)` [9]:
  `exists(/databases/$(database)/documents/users/$(request.auth.uid))`
- Recommended rules for this project (`resume/main` public read; write only for admins, admin = doc exists at `admins/{uid}`). Pattern built from the cited syntax [8][9], not a copied example; run the Firebase Rules emulator before deploying:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }

    match /resume/main {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /admins/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if false;
    }
  }
}
```

- Note: `admins/{uid}` docs must be created by hand in the console (or Admin SDK). `allow write: if false` keeps clients from self-promoting.
- Gap: I did not fetch the function-syntax section of the rules reference, so `function isAdmin()` is standard rules syntax but not quoted from a page in this run.

## 4. Client sign-up and disabling it

- `createUserWithEmailAndPassword` is callable from the client once Email/Password is enabled as a sign-in provider in the console [4]. The docs do not state a default for self-sign-up.
- Disabling: Identity Platform "User actions" (Authentication Settings → User account management → User actions) [10]. The Identity Platform docs say you can "disable user actions from the Identity Platform settings page, which prevents account creation and deletion by an end-user" [11]. For multi-tenant projects, do this per tenant via HTTP request [11].
- Unverified: I could not confirm the exact toggle label ("Enable create (sign-up)") in the docs. Verify in the console before relying on it.
- Rule-level alternative: a blocking `beforeCreate` function can reject sign-ups [12]. Not needed if the console toggle is off.
- Note: the admin login works regardless, because it's sign-in, not sign-up. Admin accounts must still be created by the console or Admin SDK.

## 5. Is the web config safe in client code?

- Yes. The docs say: "API keys for Firebase services are OK to include in code or checked-in config files" [13].
- Keys "only identify your Firebase project and app" and do not authorize access [13].
- Security comes from Security Rules and App Check: "Don't rely only on restricting and/or obscuring your API keys" [13].
- Keep the Gemini or other non-Firebase keys separate [13].

## 6. Firestore document limits (single resume document)

- Max document size: **1 MiB (1,048,576 bytes)** [14].
- Depth: 20 levels; each map or array field adds one level. Example: map → array → map = 3 levels [14].
- Nested arrays and arrays-of-arrays: the cited limits page I fetched gives depth and size only. It does not directly state "no arrays in arrays" in the part I read. Firestore's documented rule is that an array value cannot directly contain another array value. Verify on the page `https://firebase.google.com/docs/firestore/quotas` before relying on it, and design around it (arrays of maps are fine).
- Implication for a resume: one doc with arrays of maps is fine under 1 MiB and depth 20 for a typical CV. Keep the doc under ~200 KB for safety margin.

## 7. Deploy commands

- `firebase login` (add `--no-localhost` on a remote machine) [7].
- `firebase deploy --only hosting,firestore` deploys Hosting and Firestore (rules and indexes together) [7].
- Docs list `firestore` as the target for rules; `--only rules` is deprecated [7]. The docs do not define a `firestore:rules` target in the cited page. If you want a rules-only deploy, check `firebase deploy --help` on firebase-tools 16.0.1 before adding it to a script.
- Running via devDependency: `npm i -D firebase-tools@^16.0.1`, then in `package.json`: `"deploy": "firebase deploy --only hosting,firestore"`. Run with `npm run deploy`. (Standard npm usage; not from a fetched page.)

## Sources

[1] npm registry, `npm view firebase version` → 13.5.1; `npm view firebase-tools version` → 16.0.1. https://www.npmjs.com/package/firebase and https://www.npmjs.com/package/firebase-tools
[2] https://firebase.google.com/docs/web/setup (SDK 13.x, `npm install firebase`)
[3] Firestore modular functions (doc, getDoc, setDoc, serverTimestamp): URL not fetched in this run; import names are from the SDK's modular API, verify at https://firebase.google.com/docs/firestore/query-data/get-data
[4] https://firebase.google.com/docs/auth/web/password-auth (modular imports for sign-up, sign-in, sign-out)
[5] https://firebase.google.com/docs/hosting/full-config (hosting keys, ignore, rewrites, headers)
[6] https://firebase.google.com/docs/hosting/multisites (target:apply, target field, default site ID)
[7] https://firebase.google.com/docs/cli (firebase login, .firebaserc default alias, --only)
[8] https://firebase.google.com/docs/firestore/security/get-started (rules_version = '2', service/match wrapper)
[9] https://firebase.google.com/docs/firestore/security/rules-conditions (exists(), get(), $(database))
[10] https://docs.cloud.google.com/identity-platform/docs/admin/email-enumeration-protection (Authentication Settings → User account management → User actions)
[11] https://docs.cloud.google.com/identity-platform/docs/concepts-manage-users (disable user actions; prevents account creation and deletion by end user)
[12] https://firebase.google.com/docs/auth/extend-with-blocking-functions (beforeCreate blocking)
[13] https://firebase.google.com/docs/projects/api-keys (Firebase API keys safe in client code)
[14] https://firebase.google.com/docs/firestore/quotas (1 MiB document size, depth 20)

## Not Found / gaps

- Exact console label for sign-up disable: not verified.
- `site` key in firebase.json: not documented; `target` is the documented route.
- Nested-array rule wording: not directly confirmed in the fetched text.
- `firestore:rules` deploy target: not in the cited CLI page.

Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-firebase-resume-admin/research/R-02-firebase-docs.md

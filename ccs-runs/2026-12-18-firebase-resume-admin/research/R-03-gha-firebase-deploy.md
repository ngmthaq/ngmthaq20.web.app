# R-03 — GitHub Actions → firebase deploy (service account key) — IAM, credentials, versions

Status: complete (except where marked "inferred" or "year not shown")

## 1. Minimum IAM roles (service account JSON key)

- **Hosting deploy:** `roles/firebasehosting.admin` (Firebase Hosting Admin) — "Required to deploy to Hosting and preview channels" [1]. Permissions `firebasehosting.sites.*` [2].
- **CLI deploys also need:** `roles/serviceusage.apiKeysViewer` (API Keys Viewer) — "Required for CLI deploys" [1][2].
- **Hosting API enablement check:** `roles/serviceusage.serviceUsageConsumer` (Service Usage Consumer) — "to verify that the Hosting API is enabled before deploys" [1].
- **Firestore security rules:** `roles/firebaserules.admin` (Firebase Rules Admin) — "Full management of Firebase Rules"; includes `firebaserules.releases.*` and `firebaserules.rulesets.*` [3]. Firebase docs say a custom role with `firebaserules.*` also works [4].
- **Firestore indexes:** `roles/datastore.indexAdmin` (Cloud Datastore Index Admin) or `roles/datastore.owner` / Editor / Owner — per the index-creation role list [5]. Firebase docs say indexes can be deployed with the CLI [5] but do not name a role for CLI deploys. Custom-role permissions: `datastore.indexes.create/delete/get/list/update` [5]. **Inferred:** indexAdmin covers `firebase deploy --only firestore:indexes`. (The datastore role page URL returned 404; I could not re-verify its description.)
- **Service Account User** (`roles/iam.serviceAccountUser`): grants `iam.serviceAccounts.actAs` for attaching a SA to a resource; it does not grant token creation [6]. **Not shown as required** for Hosting/rules/indexes deploys in any source I read. Add only if a deploy errors on actAs. The Firebase docs list it only under Cloud Functions deploys [2].
- Cloud Functions roles (`roles/cloudfunctions.admin`, `roles/iam.serviceAccountUser`) are needed only if `functions` is deployed [2]. Not in this `--only` list.
- Optional: `roles/run.viewer` only for Hosting rewrites to Cloud Run/Functions [1].
- Practical set for `--only hosting,firestore`: firebasehosting.admin + serviceusage.apiKeysViewer + serviceusage.serviceUsageConsumer + firebaserules.admin + datastore.indexAdmin. Least-privilege variant: a custom role with the listed permissions.

## 2. Does firebase-tools pick up GOOGLE_APPLICATION_CREDENTIALS from google-github-actions/auth?

- **Yes, by design.** Firebase CLI: "We recommend that you authenticate using Application Default Credentials when using the CLI with CI systems." and "The Firebase CLI will detect and use Application Default Credentials if they're set." [7]. `FIREBASE_TOKEN` / `login:ci` is "less secure ... and no longer recommended" [7].
- google-github-actions/auth with `create_credentials_file: true` (default) and `export_environment_variables: true` (default) exports `GOOGLE_APPLICATION_CREDENTIALS` (plus `GOOGLE_GHA_CREDS_PATH`, `CLOUDSDK_AUTH_CREDENTIAL_FILE_OVERRIDE`) and writes the file into `$GITHUB_WORKSPACE` [8].
- action-hosting-deploy docs: "the Firebase CLI reads `GOOGLE_APPLICATION_CREDENTIALS`, not the step output" — keep the credentials file enabled [9]. Checkout must run before auth, since a later checkout deletes the file [9].
- Caveats: GitHub issue #10726 (WIF, v15.x) failed in STS exchange due to a Node regression; fixed by Node 24.18.0 / 22.23.1 or firebase-tools 15.22.3 [10]. Issue #11763 (16.0.0 standalone binary) fails with `external_account` (WIF) credential files; a `credentials_json` key file is a `service_account` type, so likely not affected [11] (not verified).

## 3. Current major versions (as shown on GitHub Releases pages)

- `actions/checkout`: **v7** (v7.0.1 marked Latest, "20 Jul") [12]. Year not shown on page.
- `actions/setup-node`: **v7** (v7.2.0, "02 Dec") [13]. Year not shown on page.
- `google-github-actions/auth`: **v3** (v3.0.0 "28 Aug"; floating v3 "Latest" on 03 Sep). v2 is a floating alias, not Latest [14]. Docs examples use `@v3` [8].
- firebase-tools: 16.0.0 exists [11]; the workflow pin matters (see 2).
- Note: action-hosting-deploy's examples still use `@v0` [9]; its docs use checkout `@v7` and auth `@v3` in WIF examples [9].

## Sources
[1] https://github.com/FirebaseExtended/action-hosting-deploy (docs/service-account.md: https://github.com/FirebaseExtended/action-hosting-deploy/blob/main/docs/service-account.md)
[2] https://firebase.google.com/docs/projects/iam/permissions
[3] https://firebase.google.com/docs/projects/iam/roles-predefined-product ; https://docs.cloud.google.com/iam/docs/roles-permissions/firebaserules
[4] https://firebase.google.com/docs/firestore/security/rules-manage (404 on fetch; wording from roles-predefined-product page)
[5] https://firebase.google.com/docs/firestore/query-data/indexing
[6] https://docs.cloud.google.com/iam/docs/service-account-permissions
[7] https://firebase.google.com/docs/cli#cli-ci-systems
[8] https://github.com/google-github-actions/auth
[9] https://github.com/FirebaseExtended/action-hosting-deploy
[10] https://github.com/firebase/firebase-tools/issues/10726
[11] https://github.com/firebase/firebase-tools/issues/11763
[12] https://github.com/actions/checkout/releases
[13] https://github.com/actions/setup-node/releases
[14] https://github.com/google-github-actions/auth/releases

Saved to: /Users/ngmthaq/Documents/Repositories/ngmthaq20.web.app/ccs-runs/2026-12-18-firebase-resume-admin/research/R-03-gha-firebase-deploy.md

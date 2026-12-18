# Pipeline run — Firebase resume admin

## Request

Move https://github.com/ngmthaq/src.ngmthaq.github.io to this folder, and:

- deploy with Firebase Hosting instead of GitHub Pages;
- store the resume data in Firestore instead of Apps Script;
- add a simple admin portal to manage the resume data instead of Google Sheets.

## Decisions

| Topic           | Choice                                                    |
| --------------- | --------------------------------------------------------- |
| Repo move       | Fresh copy (no old git history), `git init` on `main`     |
| Firebase project| `ngmthaq-3958e`                                           |
| Admin login     | Firebase Auth, email + password                           |
| Data move       | "Import JSON" box in the admin portal                     |
| Onboarding      | User asked: delete the old `.claude/` folder, then run `ngmthaq-ccs:onboarding` |

## Stages

| Stage   | Status          | Output |
| ------- | --------------- | ------ |
| copy    | ✅ done          | Source files copied, `git init -b main` (not committed) |
| onboarding | ✅ done       | `.claude/references/PROJECT_OVERVIEW.md`, `CODING_CONVENTIONS.md`; Graphify (code-only) in `graphify-out/`; old `.claude/` removed |
| build   | ✅ done          | research R-01..R-03; `plan.md` (v1) + `plan-2.md` (v2: GitHub Actions deploy) approved; CS-01..17 done; TC-01..08, TC-10 PASS, TC-09 SKIPPED (no second user); review accepted; `evidence/INDEX.md` |
| verify  | ⏭ skipped        | Browser cases TC-04..08 already ran in build (Opus browser runner) |
| commit  | ✅ done          | `7565929` on `main` (one commit, user's choice); `ccs-runs/` not committed |
| ship    | ✅ done          | Repo https://github.com/ngmthaq/ngmthaq20.web.app (public); vars + `FIREBASE_SERVICE_ACCOUNT` secret set; pushed `main` (7565929, 5cb7e73, 477883b); deploy run 50339234141 ✅ → https://ngmthaq20.web.app (no PR: single-branch repo) |

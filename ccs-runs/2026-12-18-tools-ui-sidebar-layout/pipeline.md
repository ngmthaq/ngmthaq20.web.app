# Pipeline run — Tools UI: sidebar + stacked layout

## Request

> all tools UI here I saw it is not has good UX to use
> left - right panel is not good for dev tool like that

## Decisions

| Topic    | Choice |
| -------- | ------ |
| Layout   | Sidebar + stacked: tool list on the left with search; each tool has a slim header, input on top, output below, full width |
| Behavior | Live where cheap: text tools update as you type; heavy tools (image, mermaid, mock data…) keep a button |
| Scope    | All in one go (user's choice): new shell + all 24 tools in one build round. `plan` skipped. |

## Stages

| Stage  | Status         | Output |
| ------ | -------------- | ------ |
| build  | ✅ done          | research R-01..R-04; `plan.md` (v1) + `plan-2.md` (v2: MD5 fix) approved; CS-01..38 done; TC-01..17 PASS after 1 fix round (sidebar scroll, JWT placeholders, MD5 padding); review accepted; `evidence/INDEX.md` |
| verify | ⏭ skipped        | Browser cases TC-03..17 already ran in build (Opus browser runner) |
| commit | ✅ done          | `3a8613d` on `main` (39 files); `.tanstack/`, untracked graphify files and `ccs-runs/` not committed |
| ship   | ✅ done          | pushed `main` (3a8613d, 434eb4b, 2cfe705); deploy run 50418171950 ✅ → https://ngmthaq20.web.app (no PR: single-branch repo) |

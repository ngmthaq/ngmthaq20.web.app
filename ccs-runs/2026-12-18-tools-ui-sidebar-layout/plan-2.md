# Plan v2 — Tools UI: sidebar + stacked layout (change to v1)

- Spec version: v2 (all of `plan.md` v1 still applies, plus the change below)
- Approval: user approved on 2026-12-19 ("Fix it now").
- Why: browser TC-11 FAIL. `md5('hello')` returns `a9e236cb85d6df229ee3f7b6b6c10bf3`, expected `5d41402abc4b2a76b9719d911017c592`. The `md5()` body was not changed in v1, so the bug was already in the live site.

## Change

| ID | Before (v1) | After (v2) |
| -- | ----------- | ---------- |
| CS-38 | "Don't change tool logic … leave the MD5 code alone" | Fix the root cause inside `md5()` / `toUtf8Bytes()` in `src/pages/_tools/md5/index.lazy.tsx` so it returns standard RFC 1321 hex digests. Pure TS, no new package. Signatures unchanged. |

## Test cases

| ID | Covers | Type | Steps / Input | Expected Result |
| -- | ------ | ---- | ------------- | --------------- |
| TC-11 | CS-21, CS-38 | browser (manual) | `/#/md5`: type `hello` | `5d41402abc4b2a76b9719d911017c592` (unchanged) |
| TC-17 | CS-38 | browser (manual) | `/#/md5`: type `The quick brown fox jumps over the lazy dog`, then `Xin chào` | `9e107d9d372bb6826bd81d3542a419d6`; the UTF-8 one equals `node -e "console.log(require('crypto').createHash('md5').update('Xin chào').digest('hex'))"` |

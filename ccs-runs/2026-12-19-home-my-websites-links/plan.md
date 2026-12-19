# Plan — "My websites" links on the home page (approved v1, hard-coded)

- Classification: feature
- Description: Add a "My websites" section to the home page with 3 hard-coded cards that open each site in a new tab.
- Note: a Firestore-backed v2 was drafted and then dropped by the user in favour of v1.

## Functional Requirements
- FR-1: Home page shows a "My websites" section (below the tool categories) with 3 cards: Wedding, CBAP Practice, Debt Tracker.
- FR-2: Clicking a card opens its URL in a new tab (`target='_blank' rel='noopener noreferrer'`).

## Code Spec (v1)

| ID | File | Action | Shape | Data Flow |
|---|---|---|---|---|
| CS-01 | `src/helpers/websites.ts` | create | `export type WebsiteItem = { name: string; url: string; icon: string }`; `export const MY_WEBSITES: WebsiteItem[]` = Wedding `https://thangngocwedding.web.app/` `bi-heart`; CBAP Practice `https://cbap-practice-v1.web.app` `bi-mortarboard`; Debt Tracker `https://app-debt-tracker.web.app` `bi-wallet2` | static, style like `src/helpers/tools.ts:10-25` — R-01 |
| CS-02 | `src/pages/index.tsx` | modify | after the category sections: `<section>` + `<h2 className='h6 text-uppercase text-muted mb-3'>My websites</h2>` + `<Row>`; per item same `Col`/`Card className='tool-card …'` as tools (`:21-31`) but `<a href target='_blank' rel='noopener noreferrer'>` instead of `<Link>`, icon + name + small `bi-box-arrow-up-right` | `MY_WEBSITES.map` → cards — R-01 |

Conventions: single-quoted JSX attributes, Bootstrap utilities only, no new SCSS.

## Test Cases (Skip-Testing)

| ID | Covers | Type | Steps | Expected |
|---|---|---|---|---|
| TC-01 | CS-01, CS-02 | check | `yarn build` | exit 0 |
| TC-02 | CS-02 | check | `npx eslint src/pages/index.tsx src/helpers/websites.ts` | no errors |
| TC-03 | FR-1 | browser (manual) | open `/` | section with 3 cards below tools — SKIPPED (user did not ask for a browser check) |
| TC-04 | FR-2 | browser (manual) | inspect anchors | correct href, target, rel — SKIPPED (same) |

## References
| ID | File |
|---|---|
| R-01 | `research/R-01-home-page-structure.md` |
| R-02 | `research/R-02-firestore-pattern.md` (for dropped v2) |

## Task List
| # | Status | Task | Role | IDs |
|---|---|---|---|---|
| 1 | DONE | create websites.ts + home section | developer (sonnet) | CS-01, CS-02 |
| 2 | DONE | build + lint | runner (haiku) | TC-01, TC-02 |

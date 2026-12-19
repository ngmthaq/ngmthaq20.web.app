# Pipeline run: home page "my websites" links

**Request:** Add my 3 websites to the home page as plain links that open in a new tab (`target="_blank"`).

- Wedding: https://thangngocwedding.web.app/
- CBAP practice: https://cbap-practice-v1.web.app
- Debt tracker: https://app-debt-tracker.web.app

## Stages

| Stage  | Status         | Output |
| ------ | -------------- | ------ |
| build  | ✅ done | plan.md; TC-01 build PASS, TC-02 lint PASS (evidence/terminal/) |
| verify | 🔄 running | browser check TC-03, TC-04 started after commit |
| commit | ✅ done | on main (user choice) |
| ship   | ⛔ skipped | user chose commit on main, no PR |

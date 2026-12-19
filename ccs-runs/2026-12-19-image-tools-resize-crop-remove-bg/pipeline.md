# Pipeline run: image tools (resize / rotate / crop, remove background)

**Request:** Add two new tools:

- Resize / rotate / crop an image
- Remove the background of an image (dropped by the user during brainstorming, not built)

## Stages

| Stage  | Status         | Output |
| ------ | -------------- | ------ |
| build  | ✅ done | plan.md, plan-2.md (spec v2 after TC-05 fail); TC-01/02 PASS, TC-03–TC-11 PASS (evidence/) |
| verify | ⏭ skipped | browser cases already run in build by the Opus browser runner (user allowed Chrome) |
| commit | ✅ done | a2be1b1 on main, pushed to origin (user choice) |
| ship   | ⛔ skipped | user chose commit on main, no PR |

# Mobile starter-prompt handoff

## Scope

Fix the landing-page agent buttons on phones. Preserve the approved photograph,
headline, button geometry, starter prompt and desktop destinations. No telemetry,
database, skill-installation or automatic message-sending changes.

## Work packages

- [x] Inspect the published launcher and current provider documentation.
- [x] Route mobile Claude to its documented, unsent Code composer.
- [x] Give mobile Codex an explicit copy-and-open handoff.
- [x] Verify both button pairs, clipboard denial and desktop preservation.
- [x] Build, capture and review mobile, tablet and desktop.
- [ ] Wait for the complete CI suite before merging.
- [ ] Publish Pages and verify the public files.

## Current state

Branch `codex/mobile-prompt-handoff` starts from origin/main
`1dd4b3f0bd7a30b0d9c70cbb6dabc00c8badc27a`. Both current links use desktop
schemes regardless of device. Patrick reports the prompt missing on his phone.
The implementation, browser handoff checks, all 89 viewer tests and both builds
pass. Final mobile, tablet, desktop and mobile Codex handoff captures have been
opened and reviewed. CI, merge and publication are pending.

## Audit log

1. Patrick reported that the buttons open without the prompt on his phone.
   Correcting device-specific destinations is within the requested fix.
2. [Anthropic documents mobile Code prefill](https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link)
   using `https://claude.ai/code/new?q=...`. This opens a draft, requires Claude
   Code access, and uses the app when installed with a browser fallback.
3. [OpenAI documents `codex://new?prompt=...` for desktop](https://learn.chatgpt.com/docs/app/commands).
   Its [mobile guide](https://learn.chatgpt.com/docs/mobile) requires selecting
   Cloud/environment or a connected computer/project. No supported mobile
   prompt-prefill URL was established. Do not substitute an invented URL or
   ordinary ChatGPT chat. Prepare a transparent copy-and-open Codex fallback.
4. Native iPhone acceptance remains distinct from Chrome device emulation and
   URL/clipboard verification. Signed-out web probes met bot verification;
   they do not establish provider composer behavior.
5. Preserve desktop schemes and detect mobile capabilities independently of
   viewport width, including iPad's desktop-style user agent. A narrow desktop
   window must still launch its desktop app. The Codex mobile flow copies on the
   first tap, confirms the copy, then offers an explicit Open Codex link. A
   denied clipboard opens and selects the original prompt for manual copying.
6. Keep the original starter prompt and do not attach someone else's repository
   or silently switch Codex users to an ordinary ChatGPT chat. No task is sent.

## Proportions and verification

Retain the approved dominant photo and typography, 55 px controls, 21 px logos,
8 px padding and icon/button gaps. New handoff content reuses existing text-link,
status and paragraph styles. No new layout constants or ratio system.

| Viewport | Photo size | Photo fill x / y | Photo area / remaining area | Each control height |
| --- | --- | --- | --- | --- |
| 390 x 844 | 390 x 313.86 | 100% / 37.2% | 37.2% / 62.8% | 55 px |
| 820 x 1180 | 820 x 659.92 | 100% / 55.9% | 55.9% / 44.1% | 55 px |
| 1440 x 1000 | 1242.55 x 999.98 | 86.3% / 100% | 86.3% / 13.7% | 55 px |

Both controls retain widths 98.91 / 94.33 px and an 8 px gap. The full photo
retains 1168:940 without clipping. All three viewports have no document overflow.
The remaining area means outside the photograph, not text-ink whitespace.

Chrome checks exercised both mobile Codex controls, actual clipboard contents,
keyboard-focus transfer, denied clipboard, JavaScript-disabled copying, Android,
iPad desktop UA and a narrow desktop window. Mobile 200% text retains no
horizontal overflow. Provider URL checks verify the complete encoded prompt;
they do not verify native app reception. No provider requests or prompts sent.
Builds retain the existing model-bundle size notice. Source changes are below
150 lines per file; no broader refactoring is needed for this focused fix.

Evidence: Codex artifact directory `launch/mobile-prompt-handoff/` in this chat,
including `check-handoff.mjs`, `verification.json` and four reviewed PNGs.

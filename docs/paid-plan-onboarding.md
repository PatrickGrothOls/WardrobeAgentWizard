# Paid-plan onboarding requirement

## Scope

Make the required paid AI subscription clear before users launch setup and in the short ordinary-Chat handoff. Keep the skill free for personal use, preserve the approved design and raw setup request, and retain the existing environment and installation checks.

## Work packages

- [x] Verify the requirement in current primary provider documentation.
- [x] Refresh main and create a focused branch.
- [x] Add the requirement to shared starter instructions and the landing copy.
- [x] Create a verified replacement short link for the revised starter.
- [x] Check starter consistency, builds and responsive layout.
- [ ] Wait for complete CI before source merge.
- [ ] Publish Pages and verify the live files.

## Current state

Copy changes and browser checks are complete. The revised short link is https://tinyurl.com/wardrobeagentwizard-start. Ordinary Chat returned the paid-plan notice, new-Work-chat instruction and one native copyable setup block, with no extra explanation. Source CI, merge and publication remain pending. Full ChatGPT Work installation remains unverified.

## Audit log

1. Patrick requested that users understand this requires a paid subscription.
2. Official provider guidance confirms eligible paid-plan access is required for ChatGPT Work and Claude Cowork. Describe the required capability rather than implying every paid plan includes it.
3. Keep the ordinary-Chat response to two short sentences and one copyable setup block. The raw setup request and installer remain unchanged.
4. Preserve existing layout, numeric tokens, photograph, provider destinations and functional installation requirements.

## Sources checked

- https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
- https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork

Checked 2026-11-29. This requirement covers the advertised ChatGPT / Claude setup; the open source construction code itself does not require a specific subscription vendor.


## Verification

- All four starter entry points contain identical guarded setup text.
- Viewer tests: 89 passed. Showcase build passed; existing model-size warning only.
- In-app browser: actual anonymous ChatGPT response matched the required short handoff and raw setup prompt; the revised short link preserved the prompt.
- The website Copy button reported success; its textarea includes the paid notice. The automation clipboard read returned empty, so exact clipboard contents were not reverified this turn. The copy implementation is unchanged from the previously verified handoff.
- Native viewport overrides returned without resizing the in-app browser after three safe attempts. Used temporary same-origin frames loading the actual built page, without changing its CSS or DOM, to check 390 x 844, 820 x 1180 and 1440 x 1000. Measured each frame's real document viewport and scroll width; all matched, with no horizontal overflow. These are responsive browser-frame checks, not physical-device acceptance.
- Saved and inspected captures under the conversation artifact directory `launch/paid-plan-onboarding`. The approved 34% desktop copy width, 2.91% right inset, 9.47% top inset, 55 px buttons and 21 px icons remain unchanged. The shorter paid notice fits the existing layout without new style values.
- Temporary QA harnesses live only in ignored build output and are excluded from publication.

## Short-link compatibility

The original anonymous TinyURL embeds the original prompt and cannot be edited through that creation flow. It remains usable with the previous handoff wording. README and START_HERE now use the verified `wardrobeagentwizard-start` link, which includes the explicit paid-plan notice. No account or paid shortener plan was created.

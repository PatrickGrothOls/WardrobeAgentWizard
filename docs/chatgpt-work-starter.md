# ChatGPT Work starter handoff

## Scope

Make the public starter recover from ordinary ChatGPT Chat by returning one
short instruction and a copyable setup prompt. Use ChatGPT as the OpenAI
destination on the landing page and create the requested TinyURL. Preserve the
approved photo, headline, Claude route and existing installation requirements.

## Work packages

- [x] Confirm mobile prompt prefill and test automatic Work handoff.
- [x] Update the shared starter text and getting-started instructions.
- [x] Replace the Codex landing button with ChatGPT and its provider symbol.
- [x] Test the actual fallback response in an ordinary ChatGPT conversation.
- [x] Create the approved TinyURL for the updated starter and verify it.
- [x] Check consistency, builds, interactions and responsive presentation.
- [ ] Wait for full source CI before merging.
- [ ] Publish Pages and verify the live handoff.

## Current state

Branch `codex/chatgpt-work-starter` starts from the refreshed origin/main.
Patrick confirmed that the q-based link prefills on his phone, in ordinary
Chat. The tested mode parameter was ignored. Ordinary Chat neither switched
itself into Work nor created a Work task when asked in the tested account.
The shared Work starter was read-only in the browser. The guarded starter is now
consistent across README, START_HERE, the downloadable text and the landing page.
Ordinary Chat returned exactly one Work instruction and a fenced setup block with
the native Copy code control, without running setup. The approved short link is
https://tinyurl.com/wardrobeagentwizard; its redirect preserves the unsent prompt.
Source merge and Pages publication remain pending.

## Audit log

1. Patrick clarified that the intended OpenAI destination is ChatGPT, not Codex.
2. Patrick authorized TinyURL Terms acceptance and requested a concise instruction
   to switch to Work followed by setup text in a copyable output.
3. Keep the existing setup request verbatim inside the copyable block. The
   ordinary-Chat fallback must stop before setup and must not claim to switch
   modes. Work and other capable AI work environments continue the setup.
4. Keep the website's direct provider URL independent of the optional shortener;
   the TinyURL is a shareable version of the same updated prompt.
5. Local Git initially failed with no space. Removed only the task-owned,
   untracked `viewer/showcase-dist` build output; the refreshed fetch succeeded.
   Original source, media and existing evidence were retained.
6. Actual ChatGPT test returned the requested copyable fallback. The shortener
   accepted the requested alias; no account or paid plan was created.
7. Preserved the approved layout and existing numeric design tokens. ChatGPT's
   longer label still fits the narrow landscape overlay, so no CSS change was
   needed. Added LobeHub's OpenAI symbol with its MIT attribution.

## Verification

Full ChatGPT Work installation and interactive viewer acceptance remain
unverified. This change verifies the entry and recovery flow only. Final
browser evidence, source checks and publication receipts follow below.

### Browser evidence

Chrome at 100% zoom, actual built landing page on localhost, real approved photo.
These are browser-size checks, not physical iPhone or Safari acceptance. Saved
and visually reviewed under the persistent `launch/chatgpt-work-starter` artifact
directory for this conversation.

| Viewport | Document width | Result |
| --- | --- | --- |
| 390 x 844 | 390 | Both 55 px buttons visible beneath the full-width photo. |
| 820 x 1180 | 820 | Centred action pair; photo and headline retain their proportions. |
| 1440 x 1000 | 1440 | Actions remain within the roof area of the approved photograph. |
| 760 x 520 | 760 | Narrow landscape action pair fits without horizontal overflow. |

The existing desktop hero relationship remains: 34% copy width, 2.91% right
inset and 9.47% top inset. At 760 px, the action pair spans x=517.16 to 737.88;
Claude is 98.91 px wide, ChatGPT 113.82 px, with the existing 8 px gap. Every
button remains 55 px tall with the existing 21 px icon. No arbitrary shrinking
was introduced to accommodate the longer provider name.

The website Copy button reported success; the browser automation clipboard read
returned empty, so exact clipboard contents have not yet been verified there.
The ChatGPT response visibly included its native Copy code button.

### Source checks

- Starter text equality across all four entry points: passed.
- Viewer tests: 89 passed.
- Showcase build: passed, with the existing model chunk-size warning.
- Standard viewer build: passed; committed viewer output is unchanged.
- All 13 skill links verified; `git diff --check` passed.
- Diff reviewed for scope, unchanged release checksum, correct provider links and
  attribution. Full CI and publication receipts: pending.

# Mobile prompt handoff publication

## Scope

Publish the verified mobile-aware starter buttons. Retain the photograph,
design, model assets and previous static asset files.

## Work packages

- [x] Prepare checked HTML, entry script and source receipt locally.
- [x] Wait for full source CI and merge PR #31.
- [ ] Publish the Pages branch.
- [ ] Verify public bytes and the live mobile handoff.

## Current state

Candidate source `9b89611a1c14b2bf6c5e69c1fbdcf70d4bbb9eeb`.
Local browser checks, both builds and all twenty source CI jobs passed. PR #31
merged as `fd49353bb1f0e3c9bcb2d4bdd2ae854e017c329f`; its showcase source is
identical to the checked build. Publication and live verification are pending.

## Audit log

1. Patrick reported missing starter prompts after opening buttons on his phone.
2. Claude mobile uses the documented HTTPS Code prefill link. Mobile Codex
   explicitly copies and offers Open Codex; no supported mobile prefill route
   has been established. Desktop destinations and starter wording are retained.
3. Publication must wait for the complete source CI suite. Native iPhone
   reception remains unverified; browser URL checks are not presented as proof.
4. Both push and pull-request CI suites succeeded for the exact source commit
   before merging. Preserve all prior static assets while publishing the new
   entry script and HTML.

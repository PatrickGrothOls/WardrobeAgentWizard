# ChatGPT Work starter publication

## Scope

Publish the verified source change from `1f095210a5dbca03b2130ac80683298b61d187d1`: ChatGPT provider buttons, guarded copyable Work starter and OpenAI icon attribution. Preserve the approved visual composition and historical static assets.

## Work packages

- [x] Refresh origin/gh-pages and create a focused publication branch.
- [x] Copy the built index and referenced assets from the reviewed source.
- [x] Wait for complete source CI and merge the source PR.
- [x] Confirm merged source matches the reviewed build.
- [ ] Commit and publish Pages with a normal push.
- [ ] Verify deployment, live prompt URL and copyable setup text.

## Current state

All 20 source checks passed across the push and PR runs. PR #32 merged as
`e64336859e60c4b9dd952b763b083b23aa100b2e`. Merged starter and showcase source
exactly match the tested head. Pages files match that build byte for byte.
No Pages push yet.

## Audit log

1. Patrick approved the TinyURL and requested the ordinary-Chat fallback to provide a short Work instruction plus copyable setup text.
2. Keep the site URL direct to ChatGPT; README and START_HERE include the requested shareable TinyURL.
3. Reuse the approved photograph and layout with no CSS changes. Keep previous static assets available for cached pages.
4. Verified the website Copy action by pasting into an unsent ChatGPT composer:
   the prompt matched, and the test draft was cleared without sending.

## Verification

Source tests and responsive evidence are recorded in `docs/chatgpt-work-starter.md` on the source branch. Complete ChatGPT Work installation remains unverified; this publishes entry and recovery behavior only.

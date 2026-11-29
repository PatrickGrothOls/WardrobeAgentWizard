# Paid-plan notice publication

## Scope

Publish the explicit paid AI subscription requirement from tested source `5f34af34274f857d4007321e4e95ea6ec6544d3f`. Preserve all images, styles, JavaScript and existing assets.

## Work packages

- [x] Refresh gh-pages and create a focused publication branch.
- [x] Copy the tested index and update source provenance.
- [x] Wait for complete source CI and merge PR #33.
- [x] Verify merged source matches the build.
- [ ] Commit and publish with a normal Pages push.
- [ ] Verify deployment and public files.

## Current state

All 20 checks passed. PR #33 merged as `6eab9db2003d3b0675ed9d46b71de8fb409ff4c6`;
merged onboarding and showcase source exactly match the tested build. Publication
is prepared locally. The new shareable starter link is
https://tinyurl.com/wardrobeagentwizard-start and its actual ChatGPT response
has been checked.

## Audit log

1. Patrick requested that users understand a paid AI subscription is required.
2. Keep the paid-plan requirement beside the AI buttons and in setup, while clearly separating it from the free personal-use skill.
3. No styles, runtime logic, release ZIP, images or installation requirements change. Temporary responsive QA harnesses are excluded from publication.

## Verification

The reviewed source passes 89 viewer tests and both builds. All starter entry points match. Actual ordinary Chat returned only the paid-plan notice, the new-Work-chat instruction and one copyable setup block. The real production page was reviewed in 390x844, 820x1180 and 1440x1000 same-origin frames, with measured matching viewport widths and no horizontal overflow. Full ChatGPT Work installation remains unverified.

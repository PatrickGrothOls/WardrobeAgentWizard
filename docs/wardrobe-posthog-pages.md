# Analytics publication

## Scope

Publish the approved hero and the configured PostHog integration through the
existing `gh-pages` branch. Preserve the existing model, links and static files.
No source branch is merged by this publication.

## Tasks

- [x] Refresh the published branch and create the isolated publication tree.
- [x] Build with the public project token and verify all local checks.
- [x] Copy the build without removing existing static assets.
- [x] Publish and verify the site and live event receipt.

## Current state

Published and verified. The dashboard remains private. The public ingestion
token cannot read reports. Source configuration and local verification live on
`codex/wardrobe-posthog`.

## Audit log

1. Patrick requested completing setup from the signed-in session.
2. Used the current Pages route; no hosting or access change is introduced.
3. This release adds the approved hero and minimal analytics. Counts represent
   page views and button clicks, not installation or successful furniture creation.
4. The first release removed a required hash input. The correction retains it;
   the completed Pages build and actual page-view/copy/launch receipt were checked.
   Private counts are not included in this publication log.

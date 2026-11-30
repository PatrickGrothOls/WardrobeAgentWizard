# New wardrobe photo publication

## Scope

Publish the reviewed real-photo replacement from source PR #35. Preserve all
other site assets and the approved layout, wording and handoff links.

## Work packages

- [x] Verify reviewed source matches merged main.
- [x] Copy the built home page, new hashed photo and social-preview photo.
- [ ] Publish the Pages branch and verify the deployment.
- [ ] Read back live page, photo bytes and source provenance.

## Current state

Prepared from source `b576c96e653883fe6eb2208da0acbf65f987b96f`, merged as
`766f16c` through PR #35. All 89 viewer tests, both local production builds,
and both remote viewer checks passed. The broad CAD regression jobs are still
running; this release changes two photographic assets and documentation only.
No repository checks are configured as required for the source branch.

## Audit log

1. Patrick requested use of the new linked HEIC. Convert to sRGB and retain the
   original plus full-size JPEG privately. Publish only metadata-free derivatives.
2. Reuse the existing site composition and preserve cached historical assets.
   The new photo is 2336x1880, with SHA-256
   `5473fee89f00baed7c3989ffb28ad0355517996b9d7198da093f742cd119c574`.
3. Reviewed the actual built page at 390x844, 820x1180 and 1440x1000. No overflow
   or copy/furniture collision. Public readback remains to be completed.

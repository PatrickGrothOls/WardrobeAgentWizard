# Stronger local wardrobe finish

## Scope

Push the approved local photo edit further at Patrick's request. Use Pillow
and NumPy, preserve the immutable original and previous result, and retain the
photo's geometry, contents, shadows and detail. No editing or generation API.

## Tasks

- [x] Make and visually compare a stronger local edit with the current version.
- [x] Apply the selected web derivative and inspect the real responsive page.
- [ ] Publish and verify the public photo.

## Current state

Fresh branch `codex/wardrobe-photo-brighter` in the clean existing checkout.
The original edit and immutable before photo remain in Codex artifacts.

## Audit log

1. Patrick approved the direction and asked for more. Strengthen the white
   finish selectively while keeping the earlier accepted version available.
2. Reuse the existing checkout and dependencies because disk space is low.

## Edit and verification

The selected edit starts from the immutable original, not from the previously processed version. Raise paint tone lift from 0.30 to 0.86 and white neutralization from 0.40 to 0.80. Keep base exposure, local contrast, sharpening and highlight rolloff at their accepted settings. Preserve the previous approved image and old recipe in Codex artifacts.

The lossless result has no fully clipped white pixels and zero channel difference outside the feathered furniture mask. Repeat execution reproduces the chosen WebP byte for byte. Dimensions remain 1168x940; web export is 252,682 bytes. No API calls or synthetic scene content.

Production build passed. Phone, tablet, desktop and laptop page captures reviewed; headline type, responsive bounds and exact prompt targets preserved. No numerical layout or typography changes. The complete 1168:940 photo, spacing and tap targets retain their previously measured proportions. Edit tooling, both source versions, lossless master and comparison remain under `launch/wardrobe-photo-brighter/` in this chats Codex artifacts.

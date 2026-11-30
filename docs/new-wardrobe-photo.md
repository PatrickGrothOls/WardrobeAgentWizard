# New real wardrobe photograph

## Scope

Use Patrick's new Drive photo, IMG_2427.heic, for the finished wardrobe on
the landing page and its social preview. Preserve the original and full-size
JPEG in Codex artifacts. Retain the approved layout, copy and provider buttons.

## Work packages

- [x] Identify the linked HEIC and preserve its original bytes.
- [x] Decode the photo, normalize colour and create a full-size JPEG.
- [x] Export and install the optimized website image.
- [x] Build and inspect mobile, tablet and desktop views.
- [ ] Publish and verify the live image.

## Current state

Branch `codex/new-wardrobe-photo` starts from refreshed origin/main
`f7be0f9b4f91578a516b355fbce15c998e398d2c`. The linked image is 4032x3024.
The original HEIC, decoded PNG and sRGB JPEG are preserved in this chat's
`launch/wardrobe-photo-2026-11-30/` artifact directory. No source photo has
been overwritten. Both hero and social-preview WebP files now use the new photo.
Both production builds and all 89 viewer tests passed. Three browser-frame
captures were inspected; publication is next. Export settings and hashes are
saved in the artifact directory's `photo-export.json`.

## Proportions and verification plan

Preserve the approved 1168:940 hero ratio. At the photo's full 3024px height,
that ratio calls for 3757.58px width. Crop 274px from the left edge, retaining
the full photograph height and wardrobe, then export at 2336x1880 for sharper
screens. This trims 6.8% of source width. No CSS, type, button or spacing change
is planned. The existing 34% desktop copy width and photo-derived insets remain.

## Audit log

1. Patrick supplied the exact Drive link after discovery could not locate the
   upload. Replacing the real photo is explicitly requested; no synthetic image
   or wardrobe geometry changes are needed.
2. The native conversion wrote an incomplete JPEG. The installed open-source
   HEIC decoder produced a valid full-resolution PNG. Convert its embedded
   colour profile to sRGB and omit metadata from public derivatives.
3. Retain the approved image ratio to avoid changing the carefully positioned
   headline and actions. Review the actual new photo behind them before release.
4. Mobile, tablet and desktop review confirms complete image loading, no document
   overflow and no collision between wardrobe, copy and actions. The new source
   is brighter and more frontal; no additional exposure or paint treatment is
   applied. All changed repository files are assets or this branch record.

## Responsive evidence

The captures use the actual production page in fixed-size same-origin browser
frames. This verifies CSS viewports, not physical phones or Safari. Each saved
capture was opened and inspected. The original photograph's full height is
retained; only the previously documented left-edge crop is applied.

| CSS viewport | Photo size | Width / height fill | Photo area / viewport | Outside photo bounds | Provider height |
| --- | --- | --- | --- | --- | --- |
| 390x844 | 390x313.87 | 100% / 37.2% | 37.2% | 62.8% | 44px |
| 820x1180 | 820x659.93 | 100% / 55.9% | 55.9% | 44.1% | 44px |
| 1440x1000 | 1242.55x999.99 | 86.3% / 100% | 86.3% | 13.7% | 44px |

The complementary area is outside the photograph rectangle, not an estimate of
text ink or page whitespace. The approved composition takes precedence over a
generic whitespace ratio. No layout or spacing values changed.

# Local wardrobe photo finish

## Scope

Use local open-source photo editing libraries to improve the actual wardrobe
photograph's white finish, existing highlights and edge definition. No image
generation, remote editing API, new reflections, objects or furniture changes.
Keep the real source and a reproducible edit recipe in Codex artifacts.

## Tasks

- [x] Inspect the source and prepare a restrained local photo enhancement.
- [x] Compare the original and edited photograph at full size and in the page.
- [x] Build and inspect phone, tablet and desktop layouts.
- [ ] Publish and verify the edited photo on the existing site.

## Current state

Branch `codex/wardrobe-photo-finish` starts from refreshed origin/main in the
existing clean checkout to avoid unnecessary copies on the nearly full Mac.
Pillow and NumPy are installed in the active environment.

## Audit log

1. Patrick requested a shinier wardrobe photograph through code and local
   open-source libraries, explicitly excluding API calls.
2. Keep geometry, framing and scene content identical. Improve tone, color
   cast and real edge contrast without synthesizing specular reflections.

## Edit and verification

The first pass was too crisp; reduce local contrast and sharpening before accepting the final image. The selected edit uses a feathered cabinet mask, restrained low-saturation white balance, tone lift, local contrast, sharpening and highlight rolloff. The lossless master has zero fully clipped white pixels and zero channel change outside the feathered mask. Web export uses WebP quality 95: 244,322 bytes, versus the earlier 226,956-byte build image. Dimensions remain 1168x940.

Original source SHA256: `e8a8fe0f8b58dfca0958d6107c2d0ee36aa208d6d0cf35ad7c5fad347d0f6a41`. The before photo, lossless master, comparison, script and numeric recipe live in this chats Codex artifacts under `launch/wardrobe-photo-finish/`. Re-running the script from immutable before.webp reproduces the selected derivative byte for byte. No API calls or generated scene content.

Showcase build passed. Actual Chrome phone, tablet, desktop and laptop captures were reviewed. Exact heading type, responsive bounds and both prompt targets remain correct. No numerical layout or typography changes: the 1168:940 ratio, complete photo fit and existing spacing are retained. Only the two existing web photo derivatives change in the source tree.

# Filled NOT accent

## Scope

Apply the selected treatment: NOT in bold white type on a solid terracotta
background. Preserve the exact two-line wording, equal font sizes, real photo,
provider buttons and prompt content.

## Tasks

- [x] Apply the filled accent to NOT only.
- [x] Build and inspect the actual phone, tablet, desktop and laptop layouts.
- [ ] Publish and verify the live build.

## Current state

Branch `codex/not-accent-block` starts at refreshed origin/main in the clean
existing worktree. Reuse this checkout to avoid the previously observed disk
space failure. Earlier local receipt commits remain on their original branches.

## Audit log

1. Patrick selected the proposed filled terracotta block with white bold NOT.
2. Keep the headline font size and line height inherited. Use the existing
   8px spacing token for the block's horizontal inset and the established
   dark terracotta accent for accessible white text.

## Local verification

Showcase build passed. Real Chrome at phone, tablet, desktop, laptop and 320px widths confirms NOT alone has white 700-weight text on the solid accent, while both heading lines retain identical font sizes and adjacent line boxes. Text remains within the copy column and there is no horizontal overflow. Enlarged phone text and both exact prompt targets passed. All four final captures opened and reviewed. White text contrast is 6.78:1.

The only new dimension is the established 8px horizontal inset on each side of NOT. Heading size, image dimensions, spacing and 55px tap targets remain unchanged. Photo fill at 390x844 remains 100% x / 37.2% y and area; at 820x1180, 100% / 55.9%; at 1440x1000, 86.3% / 100% and 86.3% area. Short desktops keep the 1:.618 column split. Touched code files are under 150 lines.

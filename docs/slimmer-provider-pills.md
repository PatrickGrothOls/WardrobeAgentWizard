# Slimmer provider launch pills

## Scope

Reduce the internal vertical space in the Claude and ChatGPT launch pills in
both the hero and setup section. Preserve the approved photograph, typography,
button widths, horizontal spacing, provider colours and launch behavior.

## Work packages

- [x] Inspect the live source and identify the inherited button height.
- [x] Override only provider controls with less vertical padding and height.
- [x] Run relevant builds, tests and diff checks.
- [ ] Inspect phone, tablet and desktop layouts and measure both pill heights.
- [ ] Wait for complete CI before merging.
- [ ] Publish Pages and verify the live change.

## Current state

Implemented in `viewer/showcase/landing.css`. All 89 viewer tests, standard and
showcase builds, and diff checks passed. Visual review and publication are
pending. The shared button rule imposed a 55 px minimum height, so reducing
padding alone would not make the pills visibly slimmer.

## Audit log

1. Patrick requested smaller top and bottom spacing because both pills looked
   too fat. Reduce the provider controls only, not the surrounding composition.
2. Keep the existing 8 px horizontal inset and use the same token vertically.
   Step the 55 px height down by the minor golden-ratio scale, about 43.24 px,
   rounded up to a 44 px control. This reduces height by 20% while retaining a
   practical touch target. Keep the existing 21 px icons and 16 px labels.

## Proportion review

The relevant relationship is content height versus internal vertical space.
The existing 16 px type at 1.4 line height occupies 22.4 px. At 55 px, the
remaining height is 32.6 px, including borders; at 44 px it becomes 21.6 px.
Content therefore occupies 50.9% of pill height instead of 40.7%. Horizontal
padding, icon-to-label gap and inter-button gap retain the approved 8 px token.

Final runtime measurements and publication receipts will be recorded here.

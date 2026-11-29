# Compact agent button publication

## Scope

Publish the requested button padding and photographed-slope clearance fix.

## Tasks

- [x] Merge verified source through PR #30.
- [x] Copy checked landing HTML, CSS and entry script; retain prior static assets.
- [ ] Deploy and verify public assets.

## Current state

Source `c93748a6dacfe05a7d5bc63bacd2022398843795` merged as
`1dd4b3f0bd7a30b0d9c70cbb6dabc00c8badc27a`. Build and 13 viewport cases passed.
Seven final captures visually reviewed. The rounded Claude pill stays clear
of the fitted photographed slope in the smallest tested overlay. Prompt copy,
keyboard disclosure, enlarged text, reduced motion and unsent provider prefills
were checked.

## Audit log

1. User reported large padding and Claude crossing the photographed diagonal.
2. Use 8 px side padding and provider gap, retaining 55 px targets; interpolate
   the overlay action margin without adding another abrupt breakpoint.

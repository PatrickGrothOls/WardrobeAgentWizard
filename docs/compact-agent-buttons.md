# Compact agent buttons and slope clearance

## Scope

Reduce button padding at Patrick's request and keep the Claude pill clear of
the diagonal photographed ceiling edge, including small landscape layouts.
Preserve existing text, logos, colors, photo, launch URLs and 55 px hit height.

## Work packages

- [x] Compact horizontal padding and the gap between provider buttons.
- [x] Keep a smooth, width-dependent headline-to-action gap in overlay layouts.
- [x] Measure photo-edge clearance and inspect final responsive captures.
- [ ] Build, publish and verify public assets.

## Current state

Implementation verified locally. Production build and 13 viewport cases passed.
Seven final captures were opened and visually reviewed. Exact unsent launch
prefills, clipboard copy, keyboard disclosure, enlarged text and reduced motion
passed. Publication remains. Evidence is in Codex artifacts under
launch/compact-agent-buttons.

## Proportions

Use the existing 8 px token for button side padding and the between-button gap.
The paired width becomes 201.234 px instead of 258.234 px, with the same label
type, 21 px icons and 55 px target height. Preserve a 34 px headline/action gap
when room permits, easing down continuously to 8 px in the smallest overlay.
The interpolation uses existing 21/55 px scale values and is capped at 8/34 px.
Judge the rendered pill perimeter against the photographed slope, not only
the rectangular copy container.

## Audit log

1. Patrick reported excessive padding and Claude crossing the slanted edge.
2. Reduce internal and paired spacing; retain the established touch height.
3. Allow the action gap to adapt continuously rather than introducing another
   discrete layout threshold.

## Measured review

The real photo transition was sampled at 15 points. Its fitted line in source
pixels is x = 549.352 + 1.014732*y. The QA check scales that line with the photo
and samples the actual rounded pill perimeter. This is an estimate of the
photographed edge, supported by visual inspection, not an exact semantic mask.
The closest tested default pill clearance is about 7.6 CSS px in the 760 px
photo floor; normal laptop/tablet landscape has about 50.6 px clearance.

| Relationship | Before | After |
| --- | ---: | ---: |
| Button side padding | 21 px | 8 px |
| Gap between provider buttons | 13 px | 8 px |
| Claude width | 124.906 px | 98.906 px |
| Codex width | 120.328 px | 94.328 px |
| Total paired width | 258.234 px | 201.234 px |
| Button hit height | 55 px | 55 px |
| Overlay action margin | 34 px | smoothly 8 to 34 px |

The pair occupies 47.6% of the copy column on the 1440x1000 view, 62.0% on
1366x768 and 77.9% at the smallest overlay, compared with 61.1%, 79.6% and
99.9% before. The full photo aspect, headline scale and dominant 34% copy/photo
relationship are preserved. Captures are Chrome
viewport evidence; physical devices were not tested.

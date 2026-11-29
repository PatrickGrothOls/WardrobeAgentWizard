# Landing responsive composition and optical rhythm

## Scope

Fix the weaknesses measured in the live geometry audit at Patrick's request:
remove the desktop height-triggered rearrangement, show the headline and actions
on landscape tablets, stabilize brand size, and make the hint/link optical gap
21 px while retaining the full click target. Preserve the approved photograph,
headline, accents, controls, logos, copy and prompt destinations.

## Work packages

- [x] Replace the height-based split with one scalable desktop/landscape overlay.
- [x] Stabilize header type and tune the visible hint-to-link gap.
- [x] Build, measure breakpoints and inspect mobile/tablet/desktop captures.
- [x] Verify rotation, narrow width, enlarged text and prompt interactions.
- [ ] Publish and verify public assets.

## Current state

Implementation complete and verified locally. Production build passed. Thirteen
viewport cases passed, including the former 825/826 height and 1024/1025 width
thresholds. Seven final page captures were opened and visually reviewed. Prompt
copy/clipboard content, unsent provider URI prefills, keyboard disclosure, 200%
mobile text and reduced motion passed. No app JavaScript or prompt changes.
Publication remains. The before audit is preserved under launch/layout-ratio-audit;
final evidence is under launch/landing-responsive-rhythm in Codex artifacts.

## Proportions

The dominant relationship is the complete real photo and copy on its quiet wall.
Retain the photo's 1168:940 aspect and the existing 34% copy width. Existing
controls total 258.234 px: 124.906 + 13 + 120.328. The minimum photo width needed
for that copy fraction is 258.234 / 0.34 = 759.51 px, rounded to the existing
760 px responsive boundary (47.5 rem). Use a continuous width floor at that size
for overlay layouts; a short window may scroll to see the full photo.

Keep the accepted 8/13/21/34/55/89 px family. Desktop header type uses the existing
21 px token; narrow portrait uses 16 px. Removing the link's 8 px top margin
changes its text-range gap from 29 to 21 px and preserves its 55 px hit target.

## Audit log

1. Patrick asked to fix the measured weaknesses. Preserve the selected visual
   direction rather than replacing it with a new composition.
2. The observed 825/826 px height threshold changed photo scale by 21.57% and
   title position by 146.47 px. Remove that branch and scale photo width smoothly.
3. Use the existing overlay on landscape tablets. Keep stacked portrait layout
   and existing meaningful gaps; compare actual rendered boundaries after edits.
4. Simplify to one stacked default and one wide/landscape overlay. Remove the
   obsolete header/hero container-query configuration and repeated reset rules.
   The stylesheet shrank from 91 to 83 lines and retains one coherent scope.

## Measured outcome

| Relationship | Before | After |
| --- | ---: | ---: |
| Title shift across 1366x825 to 1366x826 | 146.47 px | 0.094 px |
| Photo-width change across that boundary | 182.09 px | 1.25 px |
| Brand type across that boundary | 24.56 to 18.45 px | 21 to 21 px |
| Landscape-tablet button row, 1024x768 | y=1046.20 to 1101.20 | y=183.23 to 238.23 |
| Visible hint-to-alternative-link text gap | 29 px | 21 px |
| Alternative-link target height | 55 px | 55 px |

| Final viewport | Photo width / height fill | Content-box coverage / outside boxes | Copy centre Y |
| --- | --- | --- | ---: |
| 390x844 | 100% / 37.19% | 56.99% / 43.01% | 62.37% |
| 820x1180 | 100% / 55.93% | 63.71% / 36.29% | 75.21% |
| 1440x1000 | 86.29% / 100% | 86.29% / 13.71% | 23.32% |
| 1366x768 | 69.86% / 100% | 69.86% / 30.14% | 26.04% |
| 1024x768 | 93.19% / 100% | 93.19% / 6.81% | 26.04% |

Coverage is the union of clipped image/control/text layout boxes, not perceived
visual density; the photo contains a quiet wall. Overlay copy remains 34% of
photo width. Full photo aspect is preserved everywhere. Very short landscape
windows scroll to reveal the full photo; normal portrait/landscape switching
remains intentional. Chrome viewport evidence is not physical-device acceptance.

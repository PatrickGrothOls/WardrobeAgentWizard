# Wardrobe hero framing

## Scope

Implement the selected oversized graphic hero with the real finished wardrobe and actual CAD capture framing the central headline. Balance their vertical placement on desktop, and use top-left CAD / bottom-right finished result framing on smaller portrait layouts. Provide compact “Try in ChatGPT” and “Try in Claude” pills, followed by “Requires a paid plan.” Preserve existing starter-prompt behavior and the rest of the story.

## Work packages

- [x] Start a separate branch from refreshed `origin/main`.
- [x] Export optimized transparent photo and CAD assets from the approved originals.
- [x] Replace the photographic-wall hero with semantic HTML and focused hero styles.
- [x] Connect both new pills through the existing provider launch bindings.
- [x] Review desktop, tablet and mobile, including overflow and enlarged text.
- [x] Run the existing viewer checks and both builds.
- [x] Review the final diff and commit the coherent hero change.

## Current state

The desktop photo card now tilts 13 degrees, retaining its 38.2vw size and right-edge crop. Rounded corners, shadow and text framing remain. Portrait tablet and phone positioning and 7-degree rotation are unchanged. Final captures were visually reviewed at 1440px, 820px and 390px widths, with no document overflow. The showcase build passed. The working preview is `http://127.0.0.1:5187/` and remains available for iteration. Existing working checkouts and unrelated furniture work are preserved. Publication is a separate step.

## Current refinement

- [x] Increase the desktop card tilt from 7 to 13 degrees.
- [x] Preserve the larger card, right-edge crop and existing portrait layout.
- [x] Inspect and capture desktop, tablet and mobile layouts.
- [x] Rebuild and commit the focused tilt adjustment.

## Approved direction and proportions

The user selected concept 4, then approved substituting CAD and the finished room as edge imagery. The central heading retains two equally sized lines; only NOT is accented. The visible framing is the dominant relationship: the copy occupies approximately 58% of the desktop stage width while imagery frames it from both sides. Existing Fibonacci spacing tokens and compact 44px provider controls are retained. The photograph remains authentic; the latest requested desktop edge crop is applied by the viewport rather than by editing the image.

## Proportions and rendered review

The selected composition, rather than a generic content/whitespace target, determines the primary ratio. The desktop copy is 58% of the viewport and shifts 89px left to make room for the enlarged result. The card width uses the golden 38.2% subdivision and bleeds past the right edge by the existing 89px token before rotation. Mobile and tablet portrait retain equal artwork bands around centred copy, with CAD at top left and the finished wardrobe at bottom right.

| Relationship | Derivation | Rendered value |
| --- | --- | --- |
| Desktop copy / viewport | 58% of 1440px | 835.2px / 1440px |
| Tablet copy / viewport | 820px minus 2 × 89px | 642px / 820px |
| Mobile copy / viewport | 390px minus 2 × 21px | 348px / 390px |
| Desktop heading | 5.5% of viewport width | 79.2px, two equal lines |
| Desktop photo-card margins | Centre the card rotated 13 degrees in the 992px stage | 185.25px above and below |
| Desktop photo-card width | Golden 38.2vw subdivision | 550.08px at 1440px, 20.1% wider than the preceding version |
| Desktop card / stage area before viewport crop | 550.08 × 510.85px / (1440 × 992px) | 19.7% card / 80.3% remaining stage; 38.2% horizontal and 51.5% vertical fill before rotation |
| Desktop rotated edge crop | Card right minus viewport width | 1579.41px minus 1440px = 139.41px beyond the viewport |
| Desktop copy centre | 720px minus the existing 89px token | 631px |
| Desktop CAD margins | Centre the 645.98px image in the 992px stage | 173.01px above and below |
| Tablet copy / stage centre | Centre between equal artwork bands | 630.98px / 630.98px |
| Mobile copy / stage centre | Centre between equal artwork bands | 466.64px / 466.64px |
| Tablet CAD / copy gap | Copy top minus CAD bottom | 34px, reduced from 68px |
| Tablet copy / photo-card gap | Card top minus copy bottom | 32.99px |
| Photo card | Existing Fibonacci tokens | 8px white frame, 34px corners, 13px / 34px shadow |
| Provider control height | Existing approved compact control | 44px |
| Desktop control gap / note gap | Existing Fibonacci token | 13px / 13px |
| Mobile control gap | Existing Fibonacci token | 8px |

Fresh desktop 1440 × 1000, tablet 820 × 1180 and mobile 390 × 844 CSS viewport checks were completed after increasing the desktop rotation. Saved desktop and full-hero tablet (820 × 1262) and mobile (390 × 934) captures were visually reviewed. The tilted desktop card clears the headline and retains the intentional edge crop. There is no document overflow at these widths. Portrait card positions and gaps are unchanged. This is browser emulation, not physical-device or provider-app handoff acceptance. The earlier 1024px layout check, 320px prompt/control check, 200% root-text check and console check remain separate evidence.

The current hero loads about 346 KB of authentic imagery: the original Fusion capture with its backdrop removed and a modest brightness adjustment, plus the newly supplied 1280 × 1186 photograph converted to WebP. The photo card's frame, tilt and shadow are CSS; the photograph's contents were not regenerated. Previous photo assets are retained but no longer loaded by the hero.

Validation: the fresh showcase build and diff whitespace check passed after the complete-wardrobe refinement. All 89 existing viewer tests and the standard viewer build passed for the initial implementation; this follow-up changes hero styling, its photo reference and this record. Existing large model-chunk build advisories remain outside this hero change. Temporary enlarged-text review markup was removed. Source files remain individually below 150 lines, and hero-specific styling is isolated from story and shared controls.

## Audit log

1. 2026-12-01: User instructed implementation now, followed by iteration in the working site. Raised right-hand imagery and named provider pills are explicit requirements, not additional product decisions.
2. 2026-12-01: Fetched the public website repository and created `codex/wardrobe-hero-framing` from its latest main. Keep GitHub Pages as the established host and use a local preview for this design iteration.
3. 2026-12-01: Replaced the old wall-overlay hero rules with `hero.css`; retained the existing provider-launch implementation and downstream story. Used the original photo and CAD capture for optimized transparent media.
4. 2026-12-01: A browser review caught a CAD/subtitle overlap on taller desktop windows. Scaling edge artwork by viewport width while retaining height caps restored the approved framing. The finished wardrobe starts higher than the CAD on desktop, tablet and mobile.
5. 2026-12-01: Completed responsive, prompt-link and enlarged-text checks; reviewed final captures. Tests and both builds passed. The local preview remains running for the user's next adjustment.
6. 2026-12-01: User found the wardrobe too high and requested equal desktop margins plus a top-left CAD / bottom-right finished result on smaller screens. Replaced the earlier raised-image placement with vertical centring and equal artwork bands around the responsive copy. The desktop photo's translation uses its visible alpha bounds under the approved side crop.
7. 2026-12-01: Verified visible desktop photo margins match within 0.01px, and responsive copy centres match their hero centres. Reviewed all three final captures and the full-height smaller layouts. The final showcase build passed; the preview remains available.
8. 2026-12-01: User requested tablet images closer to the centre and proposed a shadowed wardrobe card. Switched the finished result to the existing authentic room photograph, with an 8px white frame, 13px corners, soft layered shadows and the same seven-degree tilt. Tablet CAD moves 55px right and 34px down; the photo moves 55px left and 13px up. The former transparent asset is retained.
9. 2026-12-01: Reviewed the card on all three screen sizes, confirmed prompt bindings and overflow checks, measured the tighter tablet gaps, and passed the final showcase build. Current capture and measurement receipts are in the Codex `hero-site-2026-12-01/photo-card` artifact directory.
10. 2026-12-01: User supplied a tighter wardrobe photograph and requested more of the finished result. Imported it without additional cropping and changed desktop/mobile card sizing to keep the photograph inside the viewport. The tablet inward placement, white frame, soft shadow and seven-degree tilt are retained.
11. 2026-12-01: Visually reviewed desktop, tablet, mobile and narrow-phone framing; all four wardrobe bays remain visible. Confirmed document width and unchanged prompt bindings, passed the showcase build and diff check, and saved final captures and measurements in the Codex `hero-site-2026-12-01/full-wardrobe` artifact directory.
12. 2026-12-01: User requested a larger desktop card and rounded corners. Increased its width by the existing 1.272 proportion, from 25vw to 31.8vw, and used the 34px corner token. Shifted desktop copy left by the existing 89px token and constrained the supporting line to clear the enlarged card while preserving headline size. A 1024px review exposed a collision with the CAD silhouette, so that artwork receives the same leftward offset. Portrait copy and artwork positioning stay unchanged.
13. 2026-12-01: Reviewed final captures at 1440px, 1024px, 820px and 390px widths. All four wardrobe bays remain readable; the desktop text clears both illustrations. Showcase build and whitespace check passed. Captures and measurement receipts are in the Codex `hero-site-2026-12-01/larger-rounded-card` artifact directory.
14. 2026-12-01: User requested a still larger card whose tilted corner is chopped by the viewport edge. Set desktop width to the 38.2vw golden subdivision and offset its right side by the existing negative 89px token. The hero's existing clipping creates the edge crop; the photograph, headline and portrait framing remain unchanged.
15. 2026-12-01: Visually reviewed all three final captures and the smaller desktop layout. Confirmed the card bleeds past the desktop viewport while the document remains within its width. Showcase build passed; current evidence is in the Codex `hero-site-2026-12-01/edge-cropped-card` artifact directory.
16. 2026-12-01: User requested more tilt. Increased desktop rotation from 7 to the Fibonacci step of 13 degrees; retained card scale, edge crop and portrait rotation.
17. 2026-12-01: Reviewed fresh desktop, tablet and phone captures and passed the showcase build. Verified desktop card/headline separation, intentional viewport clipping and zero document overflow. Evidence is in the Codex `hero-site-2026-12-01/stronger-tilt` artifact directory.

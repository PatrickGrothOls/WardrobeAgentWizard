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

Desktop now reads diagonally from the raised CAD at top left to the photo at bottom right. The CAD leans 13 degrees counterclockwise against the photo's 21-degree clockwise tilt, with a larger silhouette and a softer layered shadow. Its desktop height is 55px greater than the photo card, a 10.8% increase at 1440px. The photo's lower corner crosses the viewport edge. The verified original Fusion screenshot keeps its correct proportions and clears the headline. Desktop copy remains centred; portrait artwork sizes and positions are unchanged and receive the same deeper shadow. Final desktop, tablet and phone captures were reviewed, including a narrower desktop check. The showcase build passed. The working preview is `http://127.0.0.1:5187/` and remains available for iteration. Publication is a separate step.

## Current refinement

- [x] Enlarge the desktop CAD slightly and give it the photo card's layered shadow while preserving the approved tilt.
- [x] Inspect and capture desktop, tablet and mobile layouts.
- [x] Rebuild and commit the focused size and shadow adjustment.

## Approved direction and proportions

The user selected concept 4, then approved substituting CAD and the finished room as edge imagery. The central heading retains two equally sized lines; only NOT is accented. The visible framing is the dominant relationship: the copy occupies approximately 58% of the desktop stage width while imagery frames it from both sides. Existing Fibonacci spacing tokens and compact 44px provider controls are retained. The photograph remains authentic; the latest requested desktop edge crop is applied by the viewport rather than by editing the image.

## Proportions and rendered review

The dominant relationship is CAD scale versus the finished result along a top-left to bottom-right axis. Both desktop artwork heights derive from the photo's 1186:1280 aspect ratio plus its 8px frame, with one additional 55px token on the CAD. The CAD uses a negative 110px left anchor (two 55px tokens) and 55px top inset, then rotates 13 degrees counterclockwise. This enlarges its silhouette while keeping the right-hand edge clear of the headline. The photo keeps its 38.2vw width and 21-degree clockwise tilt, with a bottom offset derived from the rotated corner's extension, less the 21px crop token. Desktop copy remains centred in 58% of the viewport. The CAD shadow follows its transparent outline using the photo card's 13px/34px broad shadow and 8px/13px contact shadow. Mobile and tablet portrait retain their existing diagonal composition.

| Relationship | Derivation | Rendered value |
| --- | --- | --- |
| Desktop copy / viewport | 58% of 1440px | 835.2px / 1440px |
| Tablet copy / viewport | 820px minus 2 × 89px | 642px / 820px |
| Mobile copy / viewport | 390px minus 2 × 21px | 348px / 390px |
| Desktop heading | 4.5% of viewport width | 64.8px, two equal lines |
| Desktop photo-card bounds | Rotate 21 degrees above the bottom-right anchor | 338.81px top and 1012.87px bottom in the 992px stage |
| Desktop photo-card width | Golden 38.2vw subdivision | 550.08px at 1440px, 12.4% wider than the preceding small version |
| Desktop card / stage area before corner crop | 550.08 × 510.85px / (1440 × 992px) | 19.7% card / 80.3% remaining stage; 38.2% horizontal and 51.5% vertical fill before rotation |
| Desktop rotated corner crop | Card right minus viewport width | 1568.27px minus 1440px = 128.27px beyond the viewport; the complete wardrobe stays visible |
| Desktop copy centre | Half of the viewport | 720px |
| Desktop CAD / photo height | Photo height formula + existing 55px token for CAD | CAD 565.852px / photo card 510.852px = 1.108:1 before rotation |
| Desktop CAD placement | 55px top / negative 110px left anchors, then rotate −13 degrees | Rotated bounds: top 3.83px, bottom 672.02px, right 466.42px; transparent bounds extend beyond the silhouette |
| Desktop CAD area before side crop | 519.43 × 565.85px / (1440 × 992px) | 20.6% CAD / 79.4% remaining stage; 36.1% horizontal and 57.0% vertical fill |
| Desktop lower-corner crop | Rotated card bottom minus stage height | 1012.87px minus 992px = 20.87px |
| Tablet copy / stage centre | Centre between equal artwork bands | 630.98px / 630.98px |
| Mobile copy / stage centre | Centre between equal artwork bands | 466.64px / 466.64px |
| Tablet CAD / copy gap | Copy top minus CAD bottom | 34px, reduced from 68px |
| Tablet copy / photo-card gap | Card top minus copy bottom | 32.99px |
| Photo card | Existing Fibonacci tokens | 8px white frame, 34px corners, 13px / 34px shadow |
| CAD silhouette shadow | Match both photo-card shadow layers | 13px offset / 34px blur at 15% opacity, then 8px offset / 13px blur at 8% opacity |
| Provider control height | Existing approved compact control | 44px |
| Desktop control gap / note gap | Existing Fibonacci token | 13px / 13px |
| Mobile control gap | Existing Fibonacci token | 8px |

Fresh desktop 1440 × 1000, tablet 820 × 1180 and mobile 390 × 844 CSS viewport checks were completed after the CAD enlargement and shadow adjustment. Saved desktop and full-hero tablet (820 × 1262) and mobile (390 × 934) captures were opened and visually reviewed. A further 1024 × 768 desktop check confirmed CAD height 418.609px versus the photo's 363.609px. The rotated CAD and shadow clear the headline at both desktop sizes. Both intentionally crop the lower photo corner by approximately 21px and have no document overflow. Portrait artwork positions, sizes and layout gaps are unchanged. This is browser emulation, not physical-device or provider-app handoff acceptance. Earlier control, enlarged-text and console checks remain separate evidence.

The current hero loads about 346 KB of authentic imagery: the original Fusion capture with its backdrop removed and a modest brightness adjustment, plus the newly supplied 1280 × 1186 photograph converted to WebP. The photo card's frame, tilt and shadow are CSS; the photograph's contents were not regenerated. Previous photo assets are retained but no longer loaded by the hero.

CAD provenance: reconstructed the documented source export and matched both the alpha channel and every visible RGB pixel against the current WebP. The capture report identifies `wardrobe_full.step`. This is a static Fusion screenshot, not a live CAD model or an AI-generated image. Receipt: `middle-scale-original-cad/cad-source-verification.json` in the Codex artifact directory.

Validation: the fresh showcase build and diff whitespace check passed after the CAD enlargement and shadow adjustment. All 89 existing viewer tests and the standard viewer build passed for the initial implementation; this follow-up changes only hero styling and this record. Existing large model-chunk build advisories remain outside this hero change. Temporary enlarged-text review markup was removed. Source files remain individually below 150 lines, and hero-specific styling is isolated from story and shared controls.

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
18. 2026-12-01: User requested more photo tilt and scale plus a larger CAD model with its right end coming outward and a further leftward position. Increased both desktop artwork scales by approximately 1.272, used 21-degree photo rotation, and applied CSS perspective with negative Y rotation to the authentic CAD image. This is a perspective treatment of the existing capture, not newly rendered model geometry. Portrait framing remains unchanged.
19. 2026-12-01: Reviewed final desktop, tablet and phone captures and a smaller desktop layout. Both illustrations clear the text and provider controls; document width remains within the viewport. The showcase build passed. Current captures and measurements are in the Codex `hero-site-2026-12-01/larger-artwork-depth` artifact directory.
20. 2026-12-01: User requested a smaller photo with the complete wardrobe visible and more CAD. Reduced the photo to 34vw and moved it inward while retaining the tilted corner crop. Reduced CAD scale slightly and moved its capture substantially inward. Re-centred the desktop copy and adjusted its display scale to preserve clearance between both subjects. Portrait styling remains unchanged.
21. 2026-12-01: Final desktop review shows the complete four-bay wardrobe and additional CAD bays. Tightened button padding and type only between 1024px and 1200px to avoid the artwork at narrower desktop sizes, preserving 44px height. Reviewed all three saved captures and the smaller desktop, then passed the showcase build. Evidence is in the Codex `hero-site-2026-12-01/full-wardrobe-more-cad` artifact directory.
22. 2026-12-01: User questioned the CAD authenticity and requested a middle-ground photo size. Verified `export_hero_media.py` reads the original `20261019T175020Z/wardrobe-model.png`; its capture report identifies `Vilja værelse/wardrobe_full.step`. The hero is a cropped Fusion screenshot, not a generative image or live CAD model. Removed the misleading CSS perspective distortion. Increased the photo from 34vw to 38.2vw and lowered it enough to retain the complete wardrobe while preserving tilt and the blank upper-corner crop.
23. 2026-12-01: Confirmed exact alpha and visible RGB pixel correspondence with the source export. Reviewed fresh desktop, tablet and phone captures plus the narrower desktop. The complete wardrobe remains visible, and the showcase build passed. Current evidence is in the Codex `hero-site-2026-12-01/middle-scale-original-cad` artifact directory.
24. 2026-12-01: User requested a top-left to bottom-right visual journey, matched artwork scale and a bottom-right corner crop. Both artwork heights now derive from the real photo's 1186:1280 aspect ratio plus its frame. CAD is raised to the existing 89px top inset and brought inward. The photo is bottom-anchored, with its rotated lower corner crossing the viewport by approximately the existing 21px token. Portrait framing remains unchanged.
25. 2026-12-01: Verified equal artwork heights at desktop and narrower desktop sizes, the approximately 21px lower-corner crop and no document overflow. Visually reviewed all three saved captures and passed the showcase build. Current evidence is in the Codex `hero-site-2026-12-01/matched-diagonal` artifact directory.
26. 2026-12-01: User approved the proposed 13-degree counterclockwise tilt to counterbalance the photo's clockwise lean. Applied a rigid rotation to the authentic CAD cutout, preserving its proportions and existing matched height. Portrait positioning remains unchanged.
27. 2026-12-01: Desktop review caught the tilted CAD edge touching the headline. Moved its anchor left by the existing 21px spacing token without changing scale or proportions. Reviewed fresh desktop, narrower desktop, tablet and phone captures, confirmed no document overflow, and passed the showcase build and whitespace check. Current evidence is in the Codex `hero-site-2026-12-01/opposing-cad-tilt` artifact directory.
28. 2026-12-01: User requested a slightly larger CAD and more shadow to lift it like the photo card, retaining the approved 13-degree tilt and arc. Added the existing 55px token to desktop CAD height (10.8% at 1440px), moved its anchor up 34px and left 55px to retain text clearance, and matched the card's two shadow layers along the authentic silhouette. Portrait artwork sizes and positions remain unchanged.
29. 2026-12-01: Reviewed desktop, narrower desktop, tablet and phone framing and opened all three final captures. Confirmed no document overflow, preserved tilt and photograph, and visible separation from the headline. Showcase build and whitespace check passed. Captures and measurements are in the Codex `hero-site-2026-12-01/larger-cad-shadow` artifact directory.

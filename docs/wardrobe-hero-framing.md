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

The first implementation is committed at `d2d04d7`; the subsequent balance adjustment is complete and verified. The desktop wardrobe has equal visible top and bottom margins. Mobile and tablet portrait use diagonal imagery with the copy at the hero's vertical midpoint. The working preview is `http://127.0.0.1:5187/` and remains available for iteration. Existing working checkouts and unrelated furniture work are preserved. Publication is a separate step.

## Current refinement

- [x] Centre the desktop CAD and the visible finished-wardrobe silhouette vertically.
- [x] Place the CAD at top left and the finished wardrobe at bottom right on mobile and tablet portrait, keeping the copy in the middle.
- [x] Inspect and capture the revised desktop, tablet and mobile layouts.
- [x] Rebuild and commit the focused spacing adjustment.

## Approved direction and proportions

The user selected concept 4, then approved substituting CAD and the finished room as edge imagery. The central heading retains two equally sized lines; only NOT is accented. The visible framing is the dominant relationship: the copy occupies approximately 58% of the desktop stage width while image silhouettes enter from both edges. Existing Fibonacci spacing tokens and compact 44px provider controls are retained. The real photo will be cropped only by the intentional stage framing, without replacing its contents.

## Proportions and rendered review

The selected composition, rather than a generic content/whitespace target, determines the primary ratio. The desktop copy is 58% of the viewport, centred. Image scale follows the reference width instead of viewport height, avoiding caption overlap on taller screens. Mobile and tablet portrait use equal artwork bands around the copy, with CAD at top left and the finished wardrobe at bottom right.

| Relationship | Derivation | Rendered value |
| --- | --- | --- |
| Desktop copy / viewport | 58% of 1440px | 835.2px / 1440px |
| Tablet copy / viewport | 820px minus 2 × 89px | 642px / 820px |
| Mobile copy / viewport | 390px minus 2 × 21px | 348px / 390px |
| Desktop heading | 5.5% of viewport width | 79.2px, two equal lines |
| Desktop visible photo margins | Visible alpha bounds under the side crop | 169.88px above and below |
| Desktop CAD margins | Centre the 645.98px image in the 992px stage | 173.01px above and below |
| Tablet copy / stage centre | Centre between equal artwork bands | 630.98px / 630.98px |
| Mobile copy / stage centre | Centre between equal artwork bands | 466.64px / 466.64px |
| Provider control height | Existing approved compact control | 44px |
| Desktop control gap / note gap | Existing Fibonacci token | 13px / 13px |
| Mobile control gap | Existing Fibonacci token | 8px |

Fresh desktop 1440 × 1000, tablet 820 × 1180 and mobile 390 × 844 CSS viewport captures were taken from the actual implementation and opened for visual review. Additional full-hero tablet (820 × 1262) and mobile (390 × 934) images show the complete diagonal composition below the fold. All three had zero document overflow and zero headline overflow. A 320px-wide check also had no document, heading or button text overflow. Both provider URLs contained the complete unchanged starter prompt. Console errors: none. This is browser emulation, not physical-device or provider-app handoff acceptance. The earlier implementation's 200% root-text check is retained separately from this refinement's evidence.

The two authentic media assets total about 523 KB. The CAD geometry is the original Fusion capture, with its backdrop removed and a modest brightness adjustment. The finished wardrobe uses original photo pixels with a silhouette mask and rotation; its contents were not regenerated.

Validation: the fresh showcase build passed after the spacing refinement. All 89 existing viewer tests and the standard viewer build passed for the initial implementation; this follow-up changes only hero styling and its record. Existing large model-chunk build advisories remain outside this hero change. Temporary enlarged-text review markup was removed. Source files remain individually below 150 lines, and hero-specific styling is isolated from story and shared controls.

## Audit log

1. 2026-12-01: User instructed implementation now, followed by iteration in the working site. Raised right-hand imagery and named provider pills are explicit requirements, not additional product decisions.
2. 2026-12-01: Fetched the public website repository and created `codex/wardrobe-hero-framing` from its latest main. Keep GitHub Pages as the established host and use a local preview for this design iteration.
3. 2026-12-01: Replaced the old wall-overlay hero rules with `hero.css`; retained the existing provider-launch implementation and downstream story. Used the original photo and CAD capture for optimized transparent media.
4. 2026-12-01: A browser review caught a CAD/subtitle overlap on taller desktop windows. Scaling edge artwork by viewport width while retaining height caps restored the approved framing. The finished wardrobe starts higher than the CAD on desktop, tablet and mobile.
5. 2026-12-01: Completed responsive, prompt-link and enlarged-text checks; reviewed final captures. Tests and both builds passed. The local preview remains running for the user's next adjustment.
6. 2026-12-01: User found the wardrobe too high and requested equal desktop margins plus a top-left CAD / bottom-right finished result on smaller screens. Replaced the earlier raised-image placement with vertical centring and equal artwork bands around the responsive copy. The desktop photo's translation uses its visible alpha bounds under the approved side crop.
7. 2026-12-01: Verified visible desktop photo margins match within 0.01px, and responsive copy centres match their hero centres. Reviewed all three final captures and the full-height smaller layouts. The final showcase build passed; the preview remains available.

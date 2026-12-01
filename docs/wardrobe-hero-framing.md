# Wardrobe hero framing

## Scope

Implement the selected oversized graphic hero with the real finished wardrobe and actual CAD capture framing the central headline. Raise the finished wardrobe for asymmetry. Replace bare provider marks with compact “Try in ChatGPT” and “Try in Claude” pills, followed by “Requires a paid plan.” Preserve existing starter-prompt behavior and the rest of the story.

## Work packages

- [x] Start a separate branch from refreshed `origin/main`.
- [x] Export optimized transparent photo and CAD assets from the approved originals.
- [x] Replace the photographic-wall hero with semantic HTML and focused hero styles.
- [x] Connect both new pills through the existing provider launch bindings.
- [x] Review desktop, tablet and mobile, including overflow and enlarged text.
- [x] Run the existing viewer checks and both builds.
- [x] Review the final diff and commit the coherent hero change.

## Current state

Implementation and verification are complete on the branch created from `origin/main` at `766f16c`. The working preview is `http://127.0.0.1:5187/` and remains available for iteration. Existing working checkouts and unrelated furniture work are preserved. Publication is a separate step.

## Approved direction and proportions

The user selected concept 4, then approved substituting CAD and the finished room as edge imagery. The central heading retains two equally sized lines; only NOT is accented. The visible framing is the dominant relationship: the copy occupies approximately 58% of the desktop stage width while image silhouettes enter from both edges. Existing Fibonacci spacing tokens and compact 44px provider controls are retained. The real photo will be cropped only by the intentional stage framing, without replacing its contents.

## Proportions and rendered review

The selected composition, rather than a generic content/whitespace target, determines the primary ratio. The desktop copy is 58% of the viewport, centred. Image scale follows the reference width instead of viewport height, avoiding caption overlap on taller screens. Mobile and tablet portrait rearrange the images above the text.

| Relationship | Derivation | Rendered value |
| --- | --- | --- |
| Desktop copy / viewport | 58% of 1440px | 835.2px / 1440px |
| Tablet copy / viewport | 820px minus 2 × 89px | 642px / 820px |
| Mobile copy / viewport | 390px minus 2 × 21px | 348px / 390px |
| Desktop heading | 5.5% of viewport width | 79.2px, two equal lines |
| Desktop vertical image separation | CAD top minus photo top | 296.42px − 69.44px = 226.98px |
| Provider control height | Existing approved compact control | 44px |
| Desktop control gap / note gap | Existing Fibonacci token | 13px / 13px |
| Mobile control gap | Existing Fibonacci token | 8px |

Desktop 1440 × 1000, tablet 820 × 1180 and mobile 390 × 844 CSS viewports were captured from the actual implementation and opened for visual review. All three had zero document overflow and zero headline overflow. Both provider URLs contained the complete unchanged starter prompt. The 200% root-text check at a 352px viewport also had no document, heading or button text overflow. Console errors: none. This is browser emulation, not physical-device or provider-app handoff acceptance. The mobile JPEG is 845 pixels high because of fractional browser scaling.

The two authentic media assets total about 523 KB. The CAD geometry is the original Fusion capture, with its backdrop removed and a modest brightness adjustment. The finished wardrobe uses original photo pixels with a silhouette mask and rotation; its contents were not regenerated.

Validation: all 89 existing viewer tests passed; the standard viewer build and final showcase build passed. Existing large model-chunk build advisories remain outside this hero change. Temporary enlarged-text review markup was removed. Source files remain individually below 150 lines, and hero-specific styling is isolated from story and shared controls.

## Audit log

1. 2026-12-01: User instructed implementation now, followed by iteration in the working site. Raised right-hand imagery and named provider pills are explicit requirements, not additional product decisions.
2. 2026-12-01: Fetched the public website repository and created `codex/wardrobe-hero-framing` from its latest main. Keep GitHub Pages as the established host and use a local preview for this design iteration.
3. 2026-12-01: Replaced the old wall-overlay hero rules with `hero.css`; retained the existing provider-launch implementation and downstream story. Used the original photo and CAD capture for optimized transparent media.
4. 2026-12-01: A browser review caught a CAD/subtitle overlap on taller desktop windows. Scaling edge artwork by viewport width while retaining height caps restored the approved framing. The finished wardrobe starts higher than the CAD on desktop, tablet and mobile.
5. 2026-12-01: Completed responsive, prompt-link and enlarged-text checks; reviewed final captures. Tests and both builds passed. The local preview remains running for the user's next adjustment.

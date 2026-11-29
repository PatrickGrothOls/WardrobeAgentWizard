# Slimmer provider pills publication

## Scope

Publish the provider-only vertical spacing change from `f923aa358ba767df6b3c7d5ee1dcf31f13e5ee6c`. Keep the current onboarding copy, photograph, horizontal layout, provider colours and destinations.

## Work packages

- [x] Refresh gh-pages and prepare a focused publication branch.
- [x] Copy the tested index and referenced assets, retaining old static assets.
- [x] Wait for complete source CI and merge PR #34.
- [x] Confirm merged source matches the reviewed build.
- [ ] Commit and publish Pages with a normal push.
- [ ] Verify deployment and actual live button height.

## Current state

All 20 source checks passed. PR #34 merged as
`f7be0f9b4f91578a516b355fbce15c998e398d2c`; merged showcase source matches the
reviewed build exactly. All 89 local viewer tests and both builds passed.
Responsive review is complete; Pages publication is pending.

## Audit log

1. Patrick requested less top and bottom spacing because the Claude and ChatGPT pills looked too fat.
2. Reduce the provider controls from 55 px to 44 px and use the existing 8 px vertical padding token; preserve horizontal sizes and 21 px icons.
3. Temporary responsive QA frames load the actual built page without altered CSS or markup; they are excluded from publication.

## Verification

All four launch pills measured 44 px high at phone, tablet and desktop widths. Icon centres align exactly with control centres. Document widths match 390, 820, 1440 and 760 px test frames with no horizontal overflow. Screenshots were inspected and retained in the conversation artifact directory `launch/slimmer-provider-pills`. These are responsive browser-frame checks, not physical-device acceptance.

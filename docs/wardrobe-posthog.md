# Private website analytics

## Scope

Add PostHog page-view and agent-launch reporting to the approved wardrobe site.
Keep the dashboard private, the free tier, and the existing hero and handoff.
Website clicks are not downloads, installations or successful furniture projects.
The version-only Google Form and GitHub bug reporting remain separate.

## Work packages

- [x] Refresh `origin/main` and isolate this work on `codex/wardrobe-posthog`, stacked on the approved hero.
- [x] Check PostHog's current SDK, cookieless requirements and available connection.
- [x] Add limited page-view and named click events without sending prompts or launch URLs.
- [x] Verify privacy filtering, disabled previews, and unchanged native link behavior.
- [x] Build and review the focused diff, then commit the implementation.
- [x] Connect Patrick's PostHog account and choose the project.
- [x] Enable cookieless ingestion, add the public project token and create private reporting.
- [x] Publish and verify real events in the private dashboard.

## Current state

The EU project and private dashboard are live. Browser administration was used because
the account is not connected through the plugin.
The new branch starts from hero commit `1e35ebce`; refreshed `origin/main` is an
ancestor, so the approved layout is preserved. The official SDK is pinned to
`posthog-js` 1.456.4. No account secret belongs in the website source.

## Authorized choices and audit log

1. Patrick requested visitors, revisits and separate ChatGPT/Claude click counts,
   required a free service supporting multiple sites, and selected PostHog.
2. Existing instructions require private metrics and minimal collection. Apply
   cookieless mode with no person profiles, automatic capture or recordings.
   As explained before selection, this estimates daily visitors and cannot
   establish cross-day returning visitors. Do not label it as cross-day retention.
3. Offer the PostHog connection while preparing independent site work. Activation
   remains pending until project access and its cookieless setting are confirmed.
4. Keep analytics separate from the prompt controller so failure or blocking of
   analytics does not stop opening an AI application or copying the prompt.
5. Added a public-token build gate and production-host check. An unconfigured
   production build excludes the SDK entirely; a configured build loads it as
   a separate chunk. The Google Form and installed skill viewer do not import it.
6. Prepare click beacons synchronously to avoid asynchronous compression during
   native navigation. The production-browser check confirmed the exact provider
   and placement events while following both links to intercepted test destinations.
7. Browser verification used a fake project token and intercepted every PostHog
   request. The SDK's automation filter required a normal-browser test fixture;
   production bot filtering was retained. No test events reached a real project.
8. Live ingestion exposed a missing hash input: the initial filter removed
   `$raw_user_agent`. Retained it and added a regression assertion. PostHog uses
   it for the daily hash, then strips it. This demonstrates why local request
   inspection does not establish backend receipt.
   [Official requirements](https://github.com/PostHog/posthog/blob/master/products/ingestion/skills/resolving-ingestion-warnings/references/fixing-cookieless-warnings.md).

## Verification

- 95 viewer tests passed, including six analytics privacy/interaction checks.
- Both the showcase and installed viewer builds passed. A separately configured
  production showcase build passed the browser check with the real pinned SDK.
- Captured three page views, one ChatGPT launch, one Claude launch and one copy
  request. Both native handoffs and the clipboard action worked. No page errors.
- Outgoing payloads contained only the declared fields; prompt text, full launch
  URLs, query strings, hashes, element text, person enrichment and persistent
  device IDs were absent. Browser cookies/local/session storage were empty.
- Global Privacy Control suppressed collection. Unit checks also cover DNT,
  hostname mismatch and absent configuration. Layout screenshot reviewed.
- Evidence: Codex artifact directory `launch/posthog-2026-12-01/`, containing
  `hero.jpg` and `browser-report.json`. This proves local requests and behavior,
  not receipt by a live PostHog project or physical-phone behavior.
- Production dependency audit reported the pre-existing `cross-spawn` 7.0.6
  advisory. Its locked version is unchanged; the newly added SDK packages had
  no reported advisory. No unrelated dependency upgrade was included.

## Event contract

| Event | Meaning | Additional fields |
| --- | --- | --- |
| `$pageview` | Landing or interactive-model page loaded | Clean page address, referring domain |
| `agent launch clicked` | Visitor clicked a provider link | `provider`: chatgpt/claude, `placement`: hero/setup |
| `starter prompt copy clicked` | Visitor requested the copy action | No prompt content; this is intent, not clipboard success |

Before sending, allow only these events and their fixed reporting fields plus
  the SDK's required token, user agent and cookieless transport markers. Drop query strings,
fragments, full referrers, destination URLs, text, persistent IDs and automatic
SDK enrichment. Respect browser DNT and Global Privacy Control by not starting.

## Activation

The build reads `VITE_POSTHOG_PROJECT_TOKEN`, `VITE_POSTHOG_API_HOST` and
`VITE_POSTHOG_HOSTNAME`; an example is next to the showcase entry point.
The project token is intentionally public and is not an account API key.
Only the configured public hostname sends events. The default is the site's
public write-only project token; an explicitly empty environment value disables
tracking. Never use an account API key in a `VITE_` variable.

In PostHog, enable Settings > Project > Web analytics > Enable cookieless
tracking before publishing a configured build. Otherwise PostHog ignores these
events. Use EU hosting for a new project. Keep dashboard sharing disabled.
Do not add a payment method for this free-tier trial.

Private reporting should show daily visitors/page views, source domains,
ChatGPT versus Claude clicks, hero versus setup clicks, and same-day conversion
from a page view to an agent launch. Filter by hostname when several sites
share the free project. Do not interpret clicks as installed or active skills.

## Project setup

- EU project `377779`; no payment method or paid feature was added.
- Automatic capture, heatmaps, web vitals and recordings are off.
- Cookieless ingestion is enabled. Public dashboard sharing is off.
- Dashboard: <https://eu.posthog.com/project/377779/dashboard/1169760>.
- Saved insight `BWvGJID7` shows the last 30 days, filtered by hostname and path.
- Empty results are expected until deployment; sample rows are not real traffic.

## Live acceptance

- Published Pages commit `dc930c2`; GitHub reports the build as complete.
- Confirmed page-view, copy and ChatGPT-launch receipt from the public site.
  The private dashboard now displays real daily results, not sample rows.
- These were owner verification actions, not evidence of customer adoption.
- The initial missing-user-agent warning was confirmed. Later events ingested
  after retaining the required field. The labelled API check is excluded from
  website reporting because it has no page pathname.
- Private counts and event identifiers are intentionally absent from this public log.
- Source is saved on `codex/wardrobe-posthog`; no source branch was merged.

Sources: [SDK](https://posthog.com/docs/libraries/js),
[configuration](https://posthog.com/docs/libraries/js/config),
[cookieless limits](https://posthog.com/tutorials/cookieless-tracking).

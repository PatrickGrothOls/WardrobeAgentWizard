/** Scope: Verify analytics cannot transmit prompt content, URL secrets or profiles. */
import assert from "node:assert/strict";
import test from "node:test";
import { LandingAnalytics } from "../showcase/LandingAnalytics.js";

class AnalyticsFixture {
  constructor(overrides = {}) {
    this.calls = [];
    this.sdk = {
      init: (token, options) => { this.options = options; },
      capture: (...args) => this.calls.push(args),
    };
    this.document = {
      referrer: "https://reddit.com/r/woodworking?private=secret#comment",
      addEventListener: (name, handler) => { this.handler = handler; },
    };
    this.location = new URL("https://wardrobe.example/?q=private-prompt#secret");
    this.navigator = {};
    Object.assign(this, overrides);
    this.analytics = new LandingAnalytics(this.sdk, this.document, this.location, this.navigator, {
      token: "phc_test", apiHost: "https://eu.i.posthog.com", hostname: "wardrobe.example",
      ...this.configuration,
    });
  }

  event(name = "$pageview", properties = {}) {
    return {
      event: name, timestamp: "2026-12-01T10:00:00Z", uuid: "event-only-id",
      $set: { email: "secret@example.com" },
      properties: {
        token: "phc_test", distinct_id: "$posthog_cookieless", $cookieless_mode: true,
        $raw_user_agent: "Mozilla/5.0",
        $current_url: this.location.href, $referrer: this.document.referrer,
        $device_id: "persistent-id", $set: { name: "Visitor" },
        $elements: [{ text: "private-prompt" }], href: "claude://cowork/new?q=private-prompt",
        ...properties,
      },
    };
  }
}

// Node's stateless test callbacks express independent boundary scenarios directly.
test("only clean page/referrer context and cookieless transport fields leave the page", () => {
  const fixture = new AnalyticsFixture();
  fixture.analytics.start();
  const result = fixture.options.before_send(fixture.event());
  assert.deepEqual(result.properties, {
    token: "phc_test", distinct_id: "$posthog_cookieless", $cookieless_mode: true,
    $process_person_profile: false, $current_url: "https://wardrobe.example/",
    $host: "wardrobe.example", $pathname: "/",
    $raw_user_agent: "Mozilla/5.0",
    $referring_domain: "reddit.com", $referrer: "https://reddit.com/",
  });
  assert.equal(result.$set, undefined);
  assert.doesNotMatch(JSON.stringify(result), /secret|private-prompt|persistent-id|Visitor/);
  assert.equal(fixture.options.get_current_url(), "https://wardrobe.example/");
});

// A table keeps the event contracts together without repeating setup code.
test("unrequested event types and dynamic provider values are rejected", () => {
  const fixture = new AnalyticsFixture();
  for (const event of [
    fixture.event("$identify"), fixture.event("agent launch clicked", { provider: "email@secret.com", placement: "hero" }),
    fixture.event("agent launch clicked", { provider: "chatgpt", placement: "secret" }),
  ]) assert.equal(fixture.analytics.filter(event), null);
});

// Each blocked startup must avoid both SDK initialization and click listeners.
test("missing configuration, previews and privacy signals send nothing", () => {
  for (const overrides of [
    { configuration: { token: "" } },
    { location: new URL("http://localhost:5187/") },
    { navigator: { doNotTrack: "1" } },
    { navigator: { globalPrivacyControl: true } },
  ]) {
    const fixture = new AnalyticsFixture(overrides);
    fixture.analytics.start();
    assert.equal(fixture.options, undefined);
    assert.equal(fixture.handler, undefined);
    assert.deepEqual(fixture.calls, []);
  }
});

// Assert collection controls at the boundary, rather than mirroring SDK internals.
test("persistent identification, automatic collection and remote features stay disabled", () => {
  const fixture = new AnalyticsFixture();
  fixture.analytics.start();
  assert.equal(fixture.options.cookieless_mode, "always");
  assert.equal(fixture.options.person_profiles, "never");
  assert.equal(fixture.options.disable_persistence, true);
  for (const name of ["autocapture", "capture_pageview", "capture_pageleave", "capture_exceptions",
    "capture_heatmaps", "capture_performance", "capture_dead_clicks", "save_campaign_params", "save_referrer"])
    assert.equal(fixture.options[name], false, name);
  for (const name of ["disable_session_recording", "disable_surveys", "disable_external_dependency_loading",
    "advanced_disable_flags"])
    assert.equal(fixture.options[name], true, name);
});

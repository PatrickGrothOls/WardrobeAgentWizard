/** Scope: Send only cookieless page views and named launch/copy clicks to PostHog. */
export class LandingAnalytics {
  constructor(sdk, document, location, navigator, configuration) {
    this.sdk = sdk;
    this.document = document;
    this.location = location;
    this.navigator = navigator;
    this.configuration = configuration;
    this.enabled = false;
    this.currentUrl = `${location.origin}${location.pathname}`;
    this.referringDomain = document.referrer ? new URL(document.referrer).hostname : "";
  }

  start() {
    const { token, hostname, apiHost } = this.configuration;
    const disabled = [
      !token, this.location.hostname !== hostname,
      this.navigator.globalPrivacyControl === true, this.navigator.doNotTrack === "1",
    ].some(Boolean);
    if (disabled) return;
    this.sdk.init(token, {
      api_host: apiHost,
      cookieless_mode: "always",
      person_profiles: "never",
      disable_persistence: true,
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_dead_clicks: false,
      capture_exceptions: false,
      capture_performance: false,
      capture_heatmaps: false,
      rageclick: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_external_dependency_loading: true,
      advanced_disable_flags: true,
      save_campaign_params: false,
      save_referrer: false,
      request_batching: false,
      // SDK callbacks retain this instance's fixed page context and event allowlist.
      get_current_url: () => this.currentUrl,
      before_send: event => this.filter(event),
    });
    this.enabled = true;
    this.document.addEventListener("click", event => this.click(event));
    this.capture("$pageview");
  }

  click(event) {
    const launch = event.target.closest("[data-prompt-launch]");
    if (launch) {
      this.capture("agent launch clicked", {
        provider: launch.dataset.promptLaunch,
        placement: launch.closest(".hero") ? "hero" : "setup",
      });
    } else if (event.target.closest("#copy-prompt")) {
      this.capture("starter prompt copy clicked");
    }
  }

  capture(name, properties = {}) {
    if (!this.enabled) return;
    // Prepare the beacon synchronously so navigation cannot cancel async compression.
    this.sdk.capture(name, properties, { transport: "sendBeacon", send_instantly: true });
  }

  filter(event) {
    const { provider, placement, token, distinct_id } = event.properties;
    const events = ["$pageview", "agent launch clicked", "starter prompt copy clicked"];
    if (!events.includes(event.event)) return null;
    const properties = {
      token, distinct_id,
      $cookieless_mode: true,
      $process_person_profile: false,
      $current_url: this.currentUrl,
      $host: this.location.hostname,
      // Required for the server hash; PostHog removes it after deriving identity.
      $raw_user_agent: event.properties.$raw_user_agent,
      $pathname: this.location.pathname,
      $referring_domain: this.referringDomain || "$direct",
      $referrer: this.referringDomain ? `https://${this.referringDomain}/` : "$direct",
    };
    if (event.event === "agent launch clicked") {
      const valid = [
        ["chatgpt", "claude"].includes(provider), ["hero", "setup"].includes(placement),
      ].every(Boolean);
      if (!valid) return null;
      Object.assign(properties, { provider, placement });
    }
    return { event: event.event, timestamp: event.timestamp, uuid: event.uuid, properties };
  }
}

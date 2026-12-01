/** Scope: Verify analytics counts provider intent without delaying native handoff or copy. */
import assert from "node:assert/strict";
import test from "node:test";
import { LandingAnalytics } from "../showcase/LandingAnalytics.js";

class ClickScenario {
  constructor() {
    this.calls = [];
    const sdk = { init() {}, capture: (...args) => this.calls.push(args) };
    const document = { referrer: "", addEventListener: (name, handler) => { this.handler = handler; } };
    this.analytics = new LandingAnalytics(sdk, document, new URL("https://wardrobe.example/"), {}, {
      token: "phc_test", hostname: "wardrobe.example", apiHost: "https://eu.i.posthog.com",
    });
    this.analytics.start();
  }

  click(provider, hero = false, copy = false) {
    const launch = provider ? {
      dataset: { promptLaunch: provider }, href: "claude://cowork/new?q=DO_NOT_SEND_THIS",
      closest: () => hero,
    } : null;
    this.handler({
      target: { closest: selector => selector === "[data-prompt-launch]" ? launch : copy },
      preventDefault() { assert.fail("Analytics must not cancel native actions"); },
      stopPropagation() { assert.fail("Analytics must not interfere with prompt handlers"); },
    });
  }
}

// Framework callbacks keep independent scenarios concise; production behavior stays in the class.
test("nested provider logos count once per click with provider and placement only", () => {
  const scenario = new ClickScenario();
  scenario.click("chatgpt", true);
  scenario.click("claude");
  assert.deepEqual(scenario.calls, [
    ["$pageview", {}, { transport: "sendBeacon", send_instantly: true }],
    ["agent launch clicked", { provider: "chatgpt", placement: "hero" }, { transport: "sendBeacon", send_instantly: true }],
    ["agent launch clicked", { provider: "claude", placement: "setup" }, { transport: "sendBeacon", send_instantly: true }],
  ]);
  assert.doesNotMatch(JSON.stringify(scenario.calls), /DO_NOT_SEND_THIS|claude:\/\//);
});

// Copy is intent only; clipboard success remains the prompt controller's responsibility.
test("copy intent is counted while unrelated clicks are ignored", () => {
  const scenario = new ClickScenario();
  scenario.click(null);
  scenario.click(null, false, true);
  assert.deepEqual(scenario.calls.map(call => call[0]), ["$pageview", "starter prompt copy clicked"]);
});

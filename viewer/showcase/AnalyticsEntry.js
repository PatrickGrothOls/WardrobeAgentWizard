/** Scope: Configure website-only analytics independently of the prompt and 3D controllers. */
import { LandingAnalytics } from "./LandingAnalytics.js";

const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
if (token) {
  // Load the optional SDK separately so it cannot hold up the prompt controller.
  const { default: posthog } = await import("posthog-js/no-external");
  new LandingAnalytics(posthog, document, window.location, navigator, {
    token,
    apiHost: import.meta.env.VITE_POSTHOG_API_HOST || "https://eu.i.posthog.com",
    hostname: import.meta.env.VITE_POSTHOG_HOSTNAME || "patrickgrothols.github.io",
  }).start();
}

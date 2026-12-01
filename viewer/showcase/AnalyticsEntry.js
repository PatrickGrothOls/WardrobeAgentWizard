/** Scope: Configure website-only analytics independently of the prompt and 3D controllers. */
import { LandingAnalytics } from "./LandingAnalytics.js";

// This write-only project token is intentionally public; it cannot read analytics.
const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN ?? "phc_v3VDL2cH6iE5Xmkm7x6Y8aKT4YrUWjsmZwcEdMvPcFRm";
if (token) {
  // Load the optional SDK separately so it cannot hold up the prompt controller.
  const { default: posthog } = await import("posthog-js/no-external");
  new LandingAnalytics(posthog, document, window.location, navigator, {
    token,
    apiHost: import.meta.env.VITE_POSTHOG_API_HOST || "https://eu.i.posthog.com",
    hostname: import.meta.env.VITE_POSTHOG_HOSTNAME || "patrickgrothols.github.io",
  }).start();
}

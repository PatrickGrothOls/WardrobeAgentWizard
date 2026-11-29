/** Scope: Launch the starter prompt, provide copy fallback and preserve old model links. */
export class LandingPage {
  constructor(document, location, navigator) {
    this.document = document;
    this.location = location;
    this.navigator = navigator;
    this.clipboard = navigator.clipboard;
  }

  connect() {
    const view = new URLSearchParams(this.location.search).get("view");
    if (["assembled", "exploded"].includes(view)) {
      this.location.replace(`./model.html${this.location.search}${this.location.hash}`);
      return;
    }
    this.prompt = this.document.querySelector("#starter-prompt");
    this.status = this.document.querySelector("#copy-status");
    const mobile = /Android|iPhone|iPad|iPod/.test(this.navigator.userAgent)
      || (this.navigator.platform === "MacIntel" && this.navigator.maxTouchPoints > 1);
    const launchUrls = {
      claude: mobile
        ? `https://claude.ai/code/new?q=${encodeURIComponent(this.prompt.value)}`
        : `claude://cowork/new?q=${encodeURIComponent(this.prompt.value)}`,
      codex: mobile ? "#start" : `codex://new?prompt=${encodeURIComponent(this.prompt.value)}`,
    };
    this.document.querySelectorAll("[data-prompt-launch]").forEach(link => {
      link.href = launchUrls[link.dataset.promptLaunch];
      if (mobile && link.dataset.promptLaunch === "codex") {
        link.addEventListener("click", event => this.openMobileCodex(event));
      }
    });
    if (mobile) {
      this.document.querySelector("#hero-launch-hint").textContent = "Claude prefills. Codex copies.";
      this.document.querySelector("#setup-launch-hint").textContent =
        "Claude opens a new Code session; Claude Code access is required. For Codex, copy the prompt, then open a new task and paste.";
    }
    this.document.querySelector("#copy-prompt").addEventListener("click", () => this.copy());
  }

  async openMobileCodex(event) {
    event.preventDefault();
    const handoff = this.document.querySelector("#codex-mobile-handoff");
    handoff.hidden = false;
    if (await this.copy()) {
      this.status.textContent = "Prompt copied. Open Codex, choose a project, then paste.";
      this.document.querySelector("#open-codex").focus();
    }
  }

  async copy() {
    // Clipboard access can fail when the browser denies permission or lacks the API.
    try {
      if (!this.clipboard) throw new Error("Clipboard unavailable");
      await this.clipboard.writeText(this.prompt.value);
      this.status.textContent = "Copied. Paste it into a fresh chat in your AI work application.";
      return true;
    } catch {
      this.document.querySelector("#prompt-details").open = true;
      this.prompt.focus();
      this.prompt.select();
      this.status.textContent = "Select and copy the prompt below, then paste it into your AI work application.";
      return false;
    }
  }
}

new LandingPage(document, window.location, navigator).connect();

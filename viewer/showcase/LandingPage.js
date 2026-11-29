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
      chatgpt: `https://chatgpt.com/?q=${encodeURIComponent(this.prompt.value)}`,
    };
    this.document.querySelectorAll("[data-prompt-launch]").forEach(link => {
      link.href = launchUrls[link.dataset.promptLaunch];
    });
    if (mobile) {
      this.document.querySelector("#setup-launch-hint").textContent =
        "In ChatGPT, choose Work before sending. Claude opens Code and requires Claude Code access.";
    }
    this.document.querySelector("#copy-prompt").addEventListener("click", () => this.copy());
  }

  async copy() {
    // Clipboard access can fail when the browser denies permission or lacks the API.
    try {
      if (!this.clipboard) throw new Error("Clipboard unavailable");
      await this.clipboard.writeText(this.prompt.value);
      this.status.textContent = "Copied. Paste it into your AI. In ChatGPT, choose Work before sending.";
    } catch {
      this.document.querySelector("#prompt-details").open = true;
      this.prompt.focus();
      this.prompt.select();
      this.status.textContent = "Select and copy the prompt below, then paste it into your AI work application.";
    }
  }
}

new LandingPage(document, window.location, navigator).connect();

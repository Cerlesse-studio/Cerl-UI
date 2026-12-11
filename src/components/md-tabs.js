/**
 * <md-tab value="tokens" active>
 *   <svg slot="icon">...</svg>
 *   Design Tokens
 *   <span slot="badge">3</span>
 * </md-tab>
 */
export class MdTab extends HTMLElement {
  static get observedAttributes() {
    return ["active", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get active() {
    return this.hasAttribute("active");
  }

  set active(val) {
    if (val) this.setAttribute("active", "");
    else this.removeAttribute("active");
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.sync();
  }

  sync() {
    const btn = this.shadowRoot.querySelector("button");
    if (!btn) return;
    btn.classList.toggle("active", this.active);
    btn.setAttribute("aria-selected", String(this.active));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; position: relative; z-index: 1; }
        button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: none;
          background: transparent;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 0.86rem;
          font-weight: 500;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          white-space: nowrap;
          cursor: pointer;
          transition:
            color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        button:hover:not(.active) {
          color: var(--md-sys-color-on-surface, #1d1b20);
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) 6%, transparent);
        }
        button:active {
          transform: scale(0.95);
        }
        button.active {
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          font-weight: 600;
        }
        button[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        ::slotted([slot="icon"]) {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }
        ::slotted([slot="badge"]) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          background-color: var(--md-sys-color-primary-container, #eaddff);
          color: var(--md-sys-color-on-primary-container, #21005d);
          font-size: 0.72rem;
          font-weight: 600;
        }
        button.active ::slotted([slot="badge"]) {
          background-color: color-mix(in srgb, currentColor 18%, transparent);
          color: inherit;
        }
      </style>
      <button class="${this.active ? "active" : ""}" type="button" role="tab" aria-selected="${this.active}" ${this.hasAttribute("disabled") ? "disabled" : ""}>
        <slot name="icon"></slot>
        <slot></slot>
        <slot name="badge"></slot>
      </button>
    `;

    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      this.dispatchEvent(
        new CustomEvent("md-tab-select", {
          detail: { value: this.getAttribute("value") || this.textContent.trim(), tab: this },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

/**
 * <md-tab-panel value="tokens" active>Panel Content</md-tab-panel>
 */
export class MdTabPanel extends HTMLElement {
  static get observedAttributes() {
    return ["active"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get active() {
    return this.hasAttribute("active");
  }

  set active(val) {
    if (val) this.setAttribute("active", "");
    else this.removeAttribute("active");
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: none;
        }
        :host([active]) {
          display: block;
          animation: md-panel-in var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        @keyframes md-panel-in {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      </style>
      <div role="tabpanel"><slot></slot></div>
    `;
  }
}

/**
 * <md-tabs>
 * Pure-color concentric tray (outer 12px - padding 4px = inner 8px active pill)
 * with physically sliding M3 default-spatial spring indicator and automatic panel syncing.
 */
export class MdTabs extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onResize = () => this.updateIndicator(false);
  }

  connectedCallback() {
    const hasPanels = Boolean(this.querySelector("md-tab-panel"));
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .tray {
          position: relative;
          display: inline-flex;
          max-width: 100%;
          gap: 4px;
          padding: 4px;
          border-radius: 12px;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          overflow-x: auto;
        }
        .indicator {
          position: absolute;
          top: 4px;
          left: 0;
          height: calc(100% - 8px);
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          pointer-events: none;
          z-index: 0;
          will-change: transform, width;
          transition:
            transform var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            width var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .indicator.no-anim { transition: none; }
        .panels {
          margin-top: ${hasPanels ? "14px" : "0"};
        }
      </style>
      <div class="tray" role="tablist">
        <div class="indicator no-anim"></div>
        <slot></slot>
      </div>
      <div class="panels">
        <slot name="panel"></slot>
      </div>
    `;

    this.addEventListener("md-tab-select", (e) => {
      e.stopPropagation();
      this.selectTab(e.detail.tab, true);
    });

    this.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const tabs = Array.from(this.querySelectorAll("md-tab:not([disabled])"));
      const idx = tabs.findIndex((t) => t.active);
      if (idx === -1 || !tabs.length) return;
      const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      this.selectTab(next, true);
      next.shadowRoot?.querySelector("button")?.focus();
    });

    this.shadowRoot.querySelector("slot").addEventListener("slotchange", () => {
      requestAnimationFrame(() => {
        this.syncPanels();
        this.updateIndicator(false);
      });
    });

    const tray = this.shadowRoot.querySelector(".tray");
    if (tray && typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(() => this.updateIndicator(false));
      this._ro.observe(tray);
    }

    window.addEventListener("resize", this._onResize);
    requestAnimationFrame(() => {
      this.syncPanels();
      this.updateIndicator(false);
    });
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this._onResize);
    if (this._ro) {
      this._ro.disconnect();
      this._ro = null;
    }
  }

  selectTab(targetTab, animate = true) {
    const value = targetTab.getAttribute("value") || targetTab.textContent.trim();
    this.querySelectorAll("md-tab").forEach((t) => {
      t.active = t === targetTab;
    });
    this.syncPanels(value);
    this.updateIndicator(animate);
    this.dispatchEvent(new CustomEvent("change", { detail: { value }, bubbles: true, composed: true }));
  }

  syncPanels(activeVal) {
    const activeTab = this.querySelector("md-tab[active]") || this.querySelector("md-tab");
    const val = activeVal || activeTab?.getAttribute("value");
    if (!val) return;
    this.querySelectorAll("md-tab-panel").forEach((panel) => {
      panel.active = panel.getAttribute("value") === val;
    });
  }

  updateIndicator(animate = true) {
    const indicator = this.shadowRoot.querySelector(".indicator");
    const tray = this.shadowRoot.querySelector(".tray");
    const active = this.querySelector("md-tab[active]") || this.querySelector("md-tab");
    if (!indicator || !tray || !active) return;

    const cRect = tray.getBoundingClientRect();
    const tRect = active.getBoundingClientRect();
    if (!tRect.width) return;

    indicator.classList.toggle("no-anim", !animate);
    indicator.style.width = `${tRect.width}px`;
    indicator.style.transform = `translateX(${tRect.left - cRect.left + tray.scrollLeft}px)`;
  }
}

if (!customElements.get("md-tab")) {
  customElements.define("md-tab", MdTab);
}
if (!customElements.get("md-tab-panel")) {
  customElements.define("md-tab-panel", MdTabPanel);
}
if (!customElements.get("md-tabs")) {
  customElements.define("md-tabs", MdTabs);
}

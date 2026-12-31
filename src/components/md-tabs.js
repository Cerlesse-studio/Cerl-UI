/**
 * <md-tab value="tokens" active>
 *   <svg slot="icon">...</svg>
 *   Design Tokens
 *   <span slot="badge">3</span>
 * </md-tab>
 */
import { CerlElement, defineElement } from "../utils/dom.js";
export class MdTab extends CerlElement {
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
        :host { display: inline-flex; position: relative; }
        button {
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          min-height: 44px;
          min-width: 40px;
          padding: 0 16px;
          border: none;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background: transparent;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: var(--md-sys-typescale-title-small-size, 14px);
          line-height: var(--md-sys-typescale-title-small-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          white-space: nowrap;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        button::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          background-color: currentColor;
          opacity: 0;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
          pointer-events: none;
        }
        button > slot {
          position: relative;
          z-index: 1;
        }
        button:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
        button:focus-visible::before { opacity: var(--md-sys-state-focus-opacity, 0.12); }
        button:active::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
        button:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: -2px;
        }
        button.active {
          color: var(--md-sys-color-inverse-on-surface, #f5eff7);
          font-weight: 600;
        }
        button[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        button[disabled]::before { opacity: 0; }
        ::slotted([slot="icon"]) {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          margin-inline-end: 8px;
        }
        ::slotted([slot="badge"]) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          min-width: 16px;
          height: 16px;
          margin-inline-start: 8px;
          padding: 0 4px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-error, #b3261e);
          color: var(--md-sys-color-on-error, #ffffff);
          font-size: var(--md-sys-typescale-label-small-size, 11px);
          line-height: var(--md-sys-typescale-label-small-line, 16px);
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        /* Non-linear press: quick squash in, springy overshoot release */
        button {
          transition:
            transform var(--md-sys-motion-press-release-duration, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        button:active:not(:disabled) {
          transform: scale(0.97);
          transition:
            transform var(--md-sys-motion-press-in-duration, 120ms) var(--md-sys-motion-press-in-easing, cubic-bezier(0.34, 1.3, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        @media (prefers-reduced-motion: reduce) {
          button, button:active { transition: none; transform: none; }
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
export class MdTabPanel extends CerlElement {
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
          animation: md-panel-in var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        @keyframes md-panel-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      </style>
      <div role="tabpanel"><slot></slot></div>
    `;
  }
}

/**
 * <md-tabs variant="primary|secondary" borderless>
 * Launcher-style pill tabs: surface-container pill tray, the active tab is
 * an inverse solid pill that slides between tabs (no underline). Panels are
 * synced automatically by value.
 */
export class MdTabs extends CerlElement {
  static get observedAttributes() {
    return ["variant", "borderless", "value"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onResize = () => this.updateIndicator(false);
    this._wired = false;
  }

  get variant() {
    return this.getAttribute("variant") === "secondary" ? "secondary" : "primary";
  }

  get value() {
    const active = this.querySelector("md-tab[active]");
    return active ? (active.getAttribute("value") || active.textContent.trim()) : (this.getAttribute("value") || "");
  }

  set value(val) {
    const next = String(val ?? "");
    const tab = Array.from(this.querySelectorAll("md-tab")).find(
      (t) => (t.getAttribute("value") || t.textContent.trim()) === next
    );
    if (this.getAttribute("value") !== next) this.setAttribute("value", next);
    if (tab) this._select(tab, true, false);
  }

  connectedCallback() {
    const hasPanels = Boolean(this.querySelector("md-tab-panel"));
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .tray {
          position: relative;
          display: inline-flex;
          gap: 2px;
          max-width: 100%;
          padding: 4px;
          border: none;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-surface-container, #f3edf7);
          overflow-x: auto;
          scrollbar-width: none;
        }
        .tray::-webkit-scrollbar { display: none; }
        :host([borderless]) .tray { background-color: transparent; }
        .indicator {
          position: absolute;
          top: 4px;
          bottom: 4px;
          left: 0;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          pointer-events: none;
          z-index: 0;
          transition:
            transform 260ms var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.2, 0, 0, 1)),
            width 260ms var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.2, 0, 0, 1));
        }
        .tray.secondary .indicator {
          background-color: var(--md-sys-color-inverse-surface, #322f35);
        }
        .indicator.no-anim { transition: none; }
        .panels {
          margin-top: ${hasPanels ? "14px" : "0"};
        }
      </style>
      <div part="tray" class="tray${this.variant === "secondary" ? " secondary" : ""}" role="tablist">
        <div class="indicator no-anim"></div>
        <slot></slot>
      </div>
      <div class="panels">
        <slot name="panel"></slot>
      </div>
    `;

    if (!this._wired) {
      this._wired = true;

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
    }

    this.shadowRoot.querySelector("slot").addEventListener("slotchange", () => {
      requestAnimationFrame(() => {
        this.syncPanels();
        this.updateIndicator(false);
      });
    });

    const tray = this.shadowRoot.querySelector(".tray");
    if (tray && typeof ResizeObserver !== "undefined") {
      if (this._ro) this._ro.disconnect();
      this._ro = new ResizeObserver(() => this.updateIndicator(false));
      this._ro.observe(tray);
    }

    window.removeEventListener("resize", this._onResize);
    window.addEventListener("resize", this._onResize);
    requestAnimationFrame(() => {
      this.syncPanels();
      this.updateIndicator(false);
    });
  }

  attributeChangedCallback(name) {
    if (!this.isConnected) return;
    if (name === "value") {
      const tab = Array.from(this.querySelectorAll("md-tab")).find(
        (t) => (t.getAttribute("value") || t.textContent.trim()) === this.getAttribute("value")
      );
      if (tab && !tab.active) this._select(tab, true, false);
    }
    if (name === "variant") {
      const tray = this.shadowRoot.querySelector(".tray");
      if (tray) {
        tray.classList.toggle("secondary", this.variant === "secondary");
        this.updateIndicator(false);
      }
    }
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this._onResize);
    if (this._ro) {
      this._ro.disconnect();
      this._ro = null;
    }
  }

  selectTab(targetTab, animate = true) {
    this._select(targetTab, animate, true);
  }

  _select(targetTab, animate = true, dispatch = true) {
    const value = targetTab.getAttribute("value") || targetTab.textContent.trim();
    this.querySelectorAll("md-tab").forEach((t) => {
      t.active = t === targetTab;
    });
    if (this.getAttribute("value") !== value) this.setAttribute("value", value);
    this.syncPanels(value);
    this.updateIndicator(animate);
    if (dispatch) {
      this.dispatchEvent(new CustomEvent("change", { detail: { value }, bubbles: true, composed: true }));
    }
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

    // Pill indicator covers the full tab; tray padding is accounted for
    // because tab rects are measured inside the padded tray.
    const inset = 0;
    indicator.classList.toggle("no-anim", !animate);
    indicator.style.width = `${tRect.width - inset * 2}px`;
    indicator.style.transform = `translateX(${tRect.left - cRect.left + tray.scrollLeft + inset}px)`;
  }
}

defineElement("md-tab", MdTab);
defineElement("md-tab-panel", MdTabPanel);
defineElement("md-tabs", MdTabs);

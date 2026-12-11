import { RIPPLE_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-segmented-option value="day" selected>日视图</md-segmented-option>
 */
export class MdSegmentedOption extends HTMLElement {
  static get observedAttributes() {
    return ["selected", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get selected() {
    return this.hasAttribute("selected");
  }

  set selected(val) {
    if (val) this.setAttribute("selected", "");
    else this.removeAttribute("selected");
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
    btn.classList.toggle("selected", this.selected);
    btn.setAttribute("aria-pressed", String(this.selected));
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; position: relative; z-index: 1; }
        button {
          position: relative;
          overflow: hidden;
          height: 32px;
          padding: 0 14px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          border: none;
          background: transparent;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 0.84rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition:
            color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        button:hover:not(.selected) {
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        button:active {
          transform: scale(0.95);
        }
        button.selected {
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          font-weight: 600;
        }
        ${RIPPLE_STYLES}
      </style>
      <button class="${this.selected ? "selected" : ""}" type="button" aria-pressed="${this.selected}">
        <slot></slot>
      </button>
    `;

    const btn = this.shadowRoot.querySelector("button");
    attachRipple(btn);
    btn.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("md-segment-select", {
          detail: { value: this.getAttribute("value") || this.textContent.trim(), option: this },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

/**
 * <md-segmented-button>
 * Concentric tray segmented control with physically sliding M3 default-spatial spring indicator.
 */
export class MdSegmentedButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onResize = () => this.updateIndicator(false);
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; }
        .group {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: none;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
        }
        .indicator {
          position: absolute;
          top: 4px;
          left: 0;
          height: calc(100% - 8px);
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          pointer-events: none;
          z-index: 0;
          will-change: transform, width;
          transition:
            transform var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            width var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .indicator.no-anim { transition: none; }
      </style>
      <div class="group" role="group">
        <div class="indicator no-anim"></div>
        <slot></slot>
      </div>
    `;

    this.addEventListener("md-segment-select", (e) => {
      e.stopPropagation();
      const options = this.querySelectorAll("md-segmented-option");
      options.forEach((opt) => {
        opt.selected = opt === e.detail.option;
      });
      this.updateIndicator(true);
      this.dispatchEvent(new CustomEvent("change", { detail: { value: e.detail.value }, bubbles: true, composed: true }));
    });

    this.shadowRoot.querySelector("slot").addEventListener("slotchange", () => {
      requestAnimationFrame(() => this.updateIndicator(false));
    });

    const group = this.shadowRoot.querySelector(".group");
    if (group && typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(() => this.updateIndicator(false));
      this._ro.observe(group);
    }

    window.addEventListener("resize", this._onResize);
    requestAnimationFrame(() => this.updateIndicator(false));
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this._onResize);
    if (this._ro) {
      this._ro.disconnect();
      this._ro = null;
    }
  }

  updateIndicator(animate = true) {
    const indicator = this.shadowRoot.querySelector(".indicator");
    const active = this.querySelector("md-segmented-option[selected]") || this.querySelector("md-segmented-option");
    if (!indicator || !active) return;

    const groupRect = this.shadowRoot.querySelector(".group").getBoundingClientRect();
    const optRect = active.getBoundingClientRect();
    if (!optRect.width) return;

    indicator.classList.toggle("no-anim", !animate);
    indicator.style.width = `${optRect.width}px`;
    indicator.style.transform = `translateX(${optRect.left - groupRect.left}px)`;
  }
}

if (!customElements.get("md-segmented-option")) {
  customElements.define("md-segmented-option", MdSegmentedOption);
}
if (!customElements.get("md-segmented-button")) {
  customElements.define("md-segmented-button", MdSegmentedButton);
}

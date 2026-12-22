import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";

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
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          position: relative;
          flex: 1 1 auto;
        }
        :host(:not(:last-of-type)) {
          border-inline-end: 1px solid var(--md-sys-color-outline, #79747e);
        }
        button {
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          flex: 1 1 auto;
          height: 38px;
          min-width: 40px;
          padding: 0 16px;
          border: none;
          background-color: transparent;
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: var(--md-sys-typescale-label-large-size, 14px);
          line-height: var(--md-sys-typescale-label-large-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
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
        button.selected {
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          color: var(--md-sys-color-on-secondary-container, #1d192b);
        }
        button[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        button[disabled]::before { opacity: 0; }
        ${RIPPLE_STYLES}
        ${PRESS_STYLES}
        button { --md-sys-motion-press-scale: 0.97; }
      </style>
      <button class="md-pressable ${this.selected ? "selected" : ""}" type="button" aria-pressed="${this.selected}" ${this.hasAttribute("disabled") ? "disabled" : ""}>
        <slot></slot>
      </button>
    `;

    const btn = this.shadowRoot.querySelector("button");
    attachRipple(btn);
    btn.addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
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
 * Material 3 segmented button: 40px high, full-corner outline frame with
 * 1px dividers; the selected segment fills with secondary-container.
 */
export class MdSegmentedButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    if (!this.shadowRoot.querySelector(".group")) {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: inline-flex; max-width: 100%; }
          .group {
            box-sizing: border-box;
            display: inline-flex;
            align-items: stretch;
            max-width: 100%;
            height: 40px;
            overflow: hidden;
            background-color: transparent;
            border: 1px solid var(--md-sys-color-outline, #79747e);
            border-radius: var(--md-sys-shape-corner-small, 8px);
          }
          ::slotted(md-segmented-option) { min-width: 0; }
        </style>
        <div class="group" role="group">
          <slot></slot>
        </div>
      `;

      this.addEventListener("md-segment-select", (e) => {
        e.stopPropagation();
        const options = this.querySelectorAll("md-segmented-option");
        options.forEach((opt) => {
          opt.selected = opt === e.detail.option;
        });
        this.dispatchEvent(new CustomEvent("change", { detail: { value: e.detail.value }, bubbles: true, composed: true }));
      });
    }
  }
}

if (!customElements.get("md-segmented-option")) {
  customElements.define("md-segmented-option", MdSegmentedOption);
}
if (!customElements.get("md-segmented-button")) {
  customElements.define("md-segmented-button", MdSegmentedButton);
}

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
        :host { display: inline-flex; }
        button {
          position: relative;
          overflow: hidden;
          height: 32px;
          padding: 0 14px;
          border-radius: 7px;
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
          transition: background-color 0.18s, color 0.18s, box-shadow 0.18s;
        }
        button:hover:not(.selected) {
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        button.selected {
          background-color: var(--md-sys-color-secondary-container, #e8def8);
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
 * Cerlesse framed tray segmented control with inner elevated rounded-rectangle active card.
 */
export class MdSegmentedButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; }
        .group {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 3px;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          border: none;
          border-radius: var(--md-sys-shape-corner-medium, 10px);
        }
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

if (!customElements.get("md-segmented-option")) {
  customElements.define("md-segmented-option", MdSegmentedOption);
}
if (!customElements.get("md-segmented-button")) {
  customElements.define("md-segmented-button", MdSegmentedButton);
}

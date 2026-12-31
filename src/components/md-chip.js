import { CerlElement, defineElement } from "../utils/dom.js";
import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-chip variant="filter|assist|suggestion" selected>Label</md-chip>
 * Launcher-style chip: 32px visual height, 14px corner, tonal fill when
 * unselected, inverse solid block when selected.
 * The button is 40px tall with a 32px visual container (::before);
 * negative host block margins keep the layout height at 32px.
 */
export class MdChip extends CerlElement {
  static get observedAttributes() {
    return ["variant", "selected", "disabled"];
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

  attributeChangedCallback(name) {
    if (!this.isConnected) return;
    if (name === "variant") this.render();
    else this.sync();
  }

  sync() {
    const btn = this.shadowRoot.querySelector(".chip");
    if (!btn) return;
    btn.classList.toggle("selected", this.selected);
    btn.setAttribute("aria-pressed", String(this.selected));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    const variant = ["filter","assist","suggestion"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "filter";
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; margin-block: -4px; }
        .chip {
          position: relative;
          box-sizing: border-box;
          display: inline-flex;
          align-items: center;
          gap: 0;
          height: 40px;
          min-width: 40px;
          padding: 0 16px;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          border: none;
          background-color: transparent;
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: var(--md-sys-typescale-label-large-size, 14px);
          line-height: var(--md-sys-typescale-label-large-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          overflow: hidden;
          transition: color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        /* 32px visual container inside the 40px touch target; the inset
           box-shadow is the state layer (hover 8% / focus,pressed 12%). */
        .chip::before {
          content: "";
          position: absolute;
          inset: 4px 0;
          z-index: 0;
          box-sizing: border-box;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          border: none;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
          pointer-events: none;
        }
        .chip:hover::before {
          box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .chip:focus-visible::before {
          box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor calc(var(--md-sys-state-focus-opacity, 0.12) * 100%), transparent);
        }
        .chip:active::before {
          box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor calc(var(--md-sys-state-pressed-opacity, 0.12) * 100%), transparent);
        }
        .chip:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .chip.selected { color: var(--md-sys-color-inverse-on-surface, #f5eff7); }
        .chip.selected::before {
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          border-color: transparent;
        }
        .chip.filter.selected { padding-inline-start: 8px; }
        /* Wrap the slot: a bare <slot> is display:contents, so its
           assigned text paints below the positioned ::before container
           and the selected fill would cover the label. */
        .chip .label {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
        }
        .box {
          position: relative;
          z-index: 1;
          width: 0;
          height: 18px;
          overflow: hidden;
          display: inline-grid;
          place-items: center;
          font-size: 14px;
          font-weight: 500;
          line-height: 1;
          opacity: 0;
          transition:
            width var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            margin-inline-end var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        .chip.selected .box {
          width: 18px;
          margin-inline-end: 8px;
          opacity: 1;
        }
        .chip[disabled] {
          opacity: 0.38;
          pointer-events: none;
          box-shadow: none;
        }
        .chip[disabled]::before { box-shadow: none; }
        ${RIPPLE_STYLES}
        ${PRESS_STYLES}
        .chip { --md-sys-motion-press-scale: 0.94; }
      </style>
      <button part="chip" class="chip md-pressable ${variant} ${this.selected ? "selected" : ""}" type="button" aria-pressed="${this.selected}" ${this.hasAttribute("disabled") ? "disabled" : ""}>
        ${variant === "filter" ? '<span class="box" aria-hidden="true"><span class="box-mark">✓</span></span>' : ""}
        <span class="label"><slot></slot></span>
      </button>
    `;

    const btn = this.shadowRoot.querySelector(".chip");
    attachRipple(btn);
    btn.addEventListener("click", () => {
      if (variant === "filter") {
        this.selected = !this.selected;
        this.dispatchEvent(new CustomEvent("change", { detail: { selected: this.selected }, bubbles: true, composed: true }));
      }
    });
  }
}

defineElement("md-chip", MdChip);

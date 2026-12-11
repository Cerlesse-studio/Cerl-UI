import { RIPPLE_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-chip variant="filter|assist|suggestion" selected>Label</md-chip>
 * Cerlesse framed tag-chip (6px radius, 1.5px stroke) with mini rounded-square status box.
 */
export class MdChip extends HTMLElement {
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

  attributeChangedCallback() {
    if (this.isConnected) this.sync();
  }

  sync() {
    const btn = this.shadowRoot.querySelector(".chip");
    if (!btn) return;
    btn.classList.toggle("selected", this.selected);
    btn.setAttribute("aria-pressed", String(this.selected));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    const variant = this.getAttribute("variant") || "filter";
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; }
        .chip {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          padding: 0 12px;
          border-radius: var(--md-sys-shape-corner-small, 6px);
          border: none;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.83rem;
          font-weight: 500;
          cursor: pointer;
          will-change: transform;
          transition:
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease);
        }
        .chip::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: currentColor;
          opacity: 0;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease;
          pointer-events: none;
        }
        .chip:hover::before {
          opacity: 0.12;
        }
        .chip:active {
          transform: scale(0.95);
        }
        .chip:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .chip.selected {
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          color: var(--md-sys-color-on-secondary-container, #1d192b);
        }
        .box {
          width: 14px;
          height: 14px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface-variant, #49454f) 18%, transparent);
          border: none;
          display: inline-grid;
          place-items: center;
          font-size: 10px;
          font-weight: 700;
          line-height: 1;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .chip.selected .box {
          background-color: color-mix(in srgb, currentColor 20%, transparent);
          color: inherit;
          transform: scale(1.06);
        }
        .box-mark {
          display: inline-block;
          transition: transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)), opacity 140ms ease;
        }
        .chip:not(.selected) .box-mark { opacity: 0; transform: scale(0.3); }
        .chip[disabled] { opacity: 0.38; pointer-events: none; }
        ${RIPPLE_STYLES}
      </style>
      <button class="chip ${this.selected ? "selected" : ""}" type="button" aria-pressed="${this.selected}">
        ${variant === "filter" ? '<span class="box"><span class="box-mark">✓</span></span>' : ""}
        <slot></slot>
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

if (!customElements.get("md-chip")) {
  customElements.define("md-chip", MdChip);
}

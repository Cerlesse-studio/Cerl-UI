import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-fab variant="primary|secondary|tertiary|surface" size="small|medium|large" label="可选扩展文本">
 * Material 3 FAB: 56px (small 40px, large 96px), large corner, extended
 * FAB is 56px high with 20px horizontal padding when label is present.
 * Elevation is restrained to level 1 (hover level 2) per design direction,
 * below the M3 default level 3.
 */
export class MdFab extends CerlElement {
  static get observedAttributes() {
    return ["variant", "size", "label", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    const variant = ["primary","secondary","tertiary","surface"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "primary";
    const size = this.getAttribute("size") || "medium";
    const label = this.getAttribute("label") || "";
    const disabled = this.hasAttribute("disabled");

    const colorMap = {
      primary: [
        "var(--md-sys-color-primary-container, #eaddff)",
        "var(--md-sys-color-on-primary-container, #21005d)",
      ],
      secondary: [
        "var(--md-sys-color-secondary-container, #e8def8)",
        "var(--md-sys-color-on-secondary-container, #1d192b)",
      ],
      tertiary: [
        "var(--md-sys-color-tertiary-container, #ffd8e4)",
        "var(--md-sys-color-on-tertiary-container, #31111d)",
      ],
      surface: [
        "var(--md-sys-color-surface-container-high, #ece6f0)",
        "var(--md-sys-color-primary, #6750a4)",
      ],
    };
    const [bg, fg] = colorMap[variant] || colorMap.primary;
    const sizeClass = size === "small" || size === "large" ? ` size-${size}` : "";
    const extendedClass = label ? " extended" : "";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; }
        .fab {
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          width: 56px;
          height: 56px;
          min-width: 56px;
          padding: 0;
          border-radius: var(--md-sys-shape-corner-large, 24px);
          border: none;
          background-color: ${bg};
          color: ${fg};
          box-shadow: var(--md-sys-elevation-1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: var(--md-sys-typescale-label-large-size, 14px);
          line-height: var(--md-sys-typescale-label-large-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition:
            box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        .fab.size-small {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border-radius: var(--md-sys-shape-corner-medium, 20px);
        }
        .fab.size-large {
          width: 96px;
          height: 96px;
          min-width: 96px;
          border-radius: var(--md-sys-shape-corner-extra-large, 32px);
        }
        .fab.extended {
          width: auto;
          height: 56px;
          min-width: 80px;
          padding: 0 20px;
          border-radius: var(--md-sys-shape-corner-large, 24px);
        }
        .fab > slot, .fab > span {
          position: relative;
          z-index: 1;
        }
        .fab svg, ::slotted(svg), ::slotted(img) {
          display: block;
          flex-shrink: 0;
          width: 24px;
          height: 24px;
        }
        .fab.size-large svg, .fab.size-large ::slotted(svg), .fab.size-large ::slotted(img) {
          width: 36px;
          height: 36px;
        }
        .fab.extended svg, .fab.extended ::slotted(svg), .fab.extended ::slotted(img) {
          width: 24px;
          height: 24px;
        }
        .fab::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: inherit;
          background-color: currentColor;
          opacity: 0;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
          pointer-events: none;
        }
        .fab:hover { box-shadow: var(--md-sys-elevation-2); }
        .fab:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
        .fab:focus-visible::before { opacity: var(--md-sys-state-focus-opacity, 0.12); }
        .fab:active { box-shadow: var(--md-sys-elevation-1); }
        .fab:active::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
        .fab:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .fab[disabled] {
          opacity: 0.38;
          pointer-events: none;
          box-shadow: none;
        }
        .fab[disabled]::before { opacity: 0; }
        ${RIPPLE_STYLES}
        ${PRESS_STYLES}
        .fab { --md-sys-motion-press-scale: 0.93; }
      </style>
      <button part="fab" class="fab md-pressable${sizeClass}${extendedClass}" type="button" ${disabled ? "disabled" : ""} aria-label="${escapeHtml(label || "操作按钮")}">
        <slot name="icon">
          <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
        </slot>
        ${label ? `<span>${escapeHtml(label)}</span>` : ""}
      </button>
    `;

    attachRipple(this.shadowRoot.querySelector(".fab"));
  }
}

defineElement("md-fab", MdFab);

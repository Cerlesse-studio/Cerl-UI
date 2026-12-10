import { RIPPLE_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-fab variant="primary|secondary|tertiary|surface" label="可选扩展文本">
 * Cerlesse framed tactile action button with crisp 1.5px border and offset bottom edge.
 */
export class MdFab extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "label", "disabled"];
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
    const variant = this.getAttribute("variant") || "primary";
    const label = this.getAttribute("label") || "";
    const disabled = this.hasAttribute("disabled");

    const colorMap = {
      primary: [
        "var(--md-sys-color-primary-container, #d3e3fd)",
        "var(--md-sys-color-on-primary-container, #041e49)",
        "var(--md-sys-color-primary, #0b57d0)",
      ],
      secondary: [
        "var(--md-sys-color-secondary-container, #c2e7ff)",
        "var(--md-sys-color-on-secondary-container, #001d35)",
        "var(--md-sys-color-secondary, #00639b)",
      ],
      tertiary: [
        "var(--md-sys-color-tertiary-container, #c4eed0)",
        "var(--md-sys-color-on-tertiary-container, #072711)",
        "var(--md-sys-color-tertiary, #146c2e)",
      ],
      surface: [
        "var(--md-sys-color-surface-container-high, #e9eef6)",
        "var(--md-sys-color-primary, #0b57d0)",
        "var(--md-sys-color-outline, #747775)",
      ],
    };
    const [bg, fg, stroke] = colorMap[variant] || colorMap.primary;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; }
        .fab {
          position: relative;
          overflow: hidden;
          height: 46px;
          min-width: 46px;
          padding: ${label ? "0 18px 0 14px" : "0 14px"};
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: none;
          background-color: ${bg};
          color: ${fg};
          box-shadow: var(--md-sys-elevation-1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          will-change: transform;
          transition:
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease);
        }
        .fab svg {
          transition: transform var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .fab::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: currentColor;
          opacity: 0;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease);
          pointer-events: none;
        }
        .fab:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: var(--md-sys-elevation-2);
        }
        .fab:hover::before {
          opacity: 0.14;
        }
        .fab:hover svg {
          transform: rotate(90deg);
        }
        .fab:active {
          transform: translateY(1px) scale(0.95);
          box-shadow: var(--md-sys-elevation-1);
        }
        .fab:active::before {
          opacity: 0.2;
        }
        .fab[disabled] { opacity: 0.38; pointer-events: none; }
        ${RIPPLE_STYLES}
      </style>
      <button class="fab" type="button" ${disabled ? "disabled" : ""} aria-label="${label || "操作按钮"}">
        <slot name="icon">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
        </slot>
        ${label ? `<span>${label}</span>` : ""}
      </button>
    `;

    attachRipple(this.shadowRoot.querySelector(".fab"));
  }
}

if (!customElements.get("md-fab")) {
  customElements.define("md-fab", MdFab);
}

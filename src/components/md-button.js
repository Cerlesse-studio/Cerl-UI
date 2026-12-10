import { RIPPLE_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-button variant="filled|tonal|elevated|outlined|text" size="md|lg" layout="horizontal|vertical" href="..." disabled>
 * Cerlesse tactile-stroke rounded-rectangle form with full-wrap icon & text support.
 */
export class MdButton extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "size", "layout", "disabled", "href", "type"];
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
    const variant = this.getAttribute("variant") || "filled";
    const size = this.getAttribute("size") || "md";
    const layout = this.getAttribute("layout") || "horizontal";
    const isVertical = layout === "vertical";
    const disabled = this.hasAttribute("disabled");
    const href = this.getAttribute("href");
    const type = this.getAttribute("type") || "button";
    const tag = href && !disabled ? "a" : "button";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; }
        .btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          flex-direction: ${isVertical ? "column" : "row"};
          align-items: center;
          justify-content: center;
          gap: ${isVertical ? "4px" : "8px"};
          min-height: ${isVertical ? "56px" : size === "lg" ? "46px" : "38px"};
          min-width: ${isVertical ? "64px" : "auto"};
          padding: ${isVertical ? "8px 12px" : `0 ${variant === "text" ? "14px" : size === "lg" ? "24px" : "20px"}`};
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: var(--md-sys-stroke-width, 1.5px) solid transparent;
          background: none;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: ${isVertical ? "0.75rem" : size === "lg" ? "0.94rem" : "0.875rem"};
          font-weight: 500;
          letter-spacing: 0.01em;
          text-decoration: none;
          cursor: pointer;
          user-select: none;
          will-change: transform, border-radius;
          transition:
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            border-radius var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease);
        }
        ::slotted(svg), ::slotted(img) {
          display: block;
          flex-shrink: 0;
        }
        .btn::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: currentColor;
          opacity: 0;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease);
          pointer-events: none;
        }
        .btn:hover::before { opacity: 0.14; }
        .btn:active::before { opacity: 0.2; }
        .btn:active {
          transform: scale(0.96) translateY(1px);
          border-radius: var(--md-sys-shape-corner-small, 6px);
        }
        .btn:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #0b57d0);
          outline-offset: 2px;
        }
        .btn[disabled] {
          opacity: 0.38;
          pointer-events: none;
          box-shadow: none;
        }
        .filled {
          background-color: var(--md-sys-color-primary, #6750a4);
          color: var(--md-sys-color-on-primary, #ffffff);
          border: none;
        }
        .filled:hover {
          box-shadow: var(--md-sys-elevation-1);
        }
        .filled:hover::before { opacity: 0.16; }
        .tonal {
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          border: none;
        }
        .elevated {
          background-color: var(--md-sys-color-surface-container-lowest, #ffffff);
          color: var(--md-sys-color-primary, #6750a4);
          border: none;
          box-shadow: var(--md-sys-elevation-2);
        }
        .outlined {
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: 1px solid var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
          color: var(--md-sys-color-primary, #6750a4);
        }
        .text {
          background-color: color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 12%, transparent);
          color: var(--md-sys-color-primary, #6750a4);
          border: none;
        }
        ${RIPPLE_STYLES}
      </style>
      <${tag}
        class="btn ${variant}"
        ${tag === "a" ? `href="${href}"` : `type="${type}"`}
        ${disabled ? "disabled" : ""}
      >
        <slot name="icon"></slot>
        <slot></slot>
      </${tag}>
    `;

    attachRipple(this.shadowRoot.querySelector(".btn"));
  }
}

if (!customElements.get("md-button")) {
  customElements.define("md-button", MdButton);
}

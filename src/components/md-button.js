import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";
import { createSheet, adoptStyles } from "../utils/dom.js";

const BUTTON_SHEET = createSheet(`
  :host { display: inline-block; }
  .btn {
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 0;
    height: 40px;
    min-height: 40px;
    min-width: 40px;
    padding: 0 24px;
    border-radius: var(--md-sys-shape-corner-small, 8px);
    border: 1px solid transparent;
    background: transparent;
    box-shadow: none;
    font-family: var(--md-sys-typescale-brand-font, inherit);
    font-size: var(--md-sys-typescale-label-large-size, 14px);
    line-height: var(--md-sys-typescale-label-large-line, 20px);
    font-weight: 500;
    letter-spacing: 0.1px;
    text-decoration: none;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
      color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
      border-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
      box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
  }
  .btn.size-lg {
    height: 48px;
    min-height: 48px;
    padding: 0 24px;
  }
  .btn.has-icon {
    gap: 8px;
    padding-inline-start: 16px;
  }
  .btn.vertical {
    flex-direction: column;
    gap: 4px;
    height: auto;
    min-height: 56px;
    min-width: 64px;
    padding: 8px 12px;
    font-size: var(--md-sys-typescale-label-medium-size, 12px);
    line-height: var(--md-sys-typescale-label-medium-line, 16px);
  }
  .btn > slot {
    position: relative;
    z-index: 1;
  }
  ::slotted([slot="icon"]) {
    display: block;
    flex-shrink: 0;
    width: 18px;
    height: 18px;
  }
  ::slotted(svg), ::slotted(img) {
    display: block;
    flex-shrink: 0;
  }
  .btn::before {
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
  .btn:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
  .btn:focus-visible::before { opacity: var(--md-sys-state-focus-opacity, 0.12); }
  .btn:active::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
  .btn:focus-visible {
    outline: 2px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: 2px;
  }
  .filled {
    background-color: var(--md-sys-color-primary, #6750a4);
    color: var(--md-sys-color-on-primary, #ffffff);
  }
  .tonal {
    background-color: var(--md-sys-color-secondary-container, #e8def8);
    color: var(--md-sys-color-on-secondary-container, #1d192b);
  }
  .elevated {
    background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
    color: var(--md-sys-color-primary, #6750a4);
    box-shadow: var(--md-sys-elevation-1);
  }
  .elevated:hover {
    box-shadow: var(--md-sys-elevation-2);
  }
  .outlined {
    background-color: transparent;
    border-color: var(--md-sys-color-outline, #79747e);
    color: var(--md-sys-color-primary, #6750a4);
  }
  .text {
    background-color: transparent;
    color: var(--md-sys-color-primary, #6750a4);
  }
  .btn[disabled] {
    opacity: 0.38;
    pointer-events: none;
    box-shadow: none;
  }
  .btn[disabled]::before { opacity: 0; }
  ${RIPPLE_STYLES}
  ${PRESS_STYLES}
`);

/**
 * <md-button variant="filled|tonal|elevated|outlined|text" size="md|lg" layout="horizontal|vertical" href="..." disabled>
 * Material 3 common button (40px, full corner) using a shared constructable stylesheet.
 */
export class MdButton extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "size", "layout", "disabled", "href", "type"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, BUTTON_SHEET);
    this._currentTag = null;
    this._el = null;
    this._hasIcon = false;
  }

  connectedCallback() {
    this._sync();
  }

  attributeChangedCallback() {
    if (this.isConnected) this._sync();
  }

  _sync() {
    const variant = this.getAttribute("variant") || "filled";
    const size = this.getAttribute("size") || "md";
    const layout = this.getAttribute("layout") || "horizontal";
    const isVertical = layout === "vertical";
    const disabled = this.hasAttribute("disabled");
    const href = this.getAttribute("href");
    const type = this.getAttribute("type") || "button";
    const tag = href && !disabled ? "a" : "button";

    if (this._currentTag !== tag || !this._el) {
      this._currentTag = tag;
      const el = document.createElement(tag);
      const iconSlot = document.createElement("slot");
      iconSlot.name = "icon";
      iconSlot.addEventListener("slotchange", () => {
        const hasIcon = iconSlot
          .assignedNodes({ flatten: true })
          .some((node) => node.nodeType === 1 || node.textContent.trim());
        if (hasIcon !== this._hasIcon) {
          this._hasIcon = hasIcon;
          if (this.isConnected) this._sync();
        }
      });
      el.append(iconSlot, document.createElement("slot"));
      if (this._el) {
        this._el.replaceWith(el);
      } else {
        this.shadowRoot.appendChild(el);
      }
      this._el = el;
      attachRipple(el);
    }

    const classes = ["btn", "md-pressable", variant];
    if (size === "lg") classes.push("size-lg");
    if (isVertical) classes.push("vertical");
    else if (this._hasIcon) classes.push("has-icon");
    this._el.className = classes.join(" ");

    if (tag === "a") {
      this._el.setAttribute("href", href);
      this._el.removeAttribute("type");
      this._el.removeAttribute("disabled");
    } else {
      this._el.setAttribute("type", type);
      this._el.removeAttribute("href");
      if (disabled) this._el.setAttribute("disabled", "");
      else this._el.removeAttribute("disabled");
    }
  }
}

if (!customElements.get("md-button")) {
  customElements.define("md-button", MdButton);
}

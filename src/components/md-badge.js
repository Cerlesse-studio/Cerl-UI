import { createSheet, adoptStyles } from "../utils/dom.js";

const BADGE_SHEET = createSheet(`
  :host { display: inline-flex; vertical-align: middle; }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 26px;
    padding: 0 10px;
    border-radius: var(--md-sys-shape-corner-small, 6px);
    background-color: var(--md-sys-color-primary-container, #eaddff);
    color: var(--md-sys-color-on-primary-container, #21005d);
    font-family: var(--md-sys-typescale-brand-font, inherit);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    line-height: 1;
    white-space: nowrap;
  }
  :host([size="sm"]) .badge {
    height: 22px;
    padding: 0 8px;
    border-radius: var(--md-sys-shape-corner-extra-small, 4px);
    font-size: 0.72rem;
  }
  :host([variant="secondary"]) .badge {
    background-color: var(--md-sys-color-secondary-container, #e8def8);
    color: var(--md-sys-color-on-secondary-container, #1d192b);
  }
  :host([variant="tertiary"]) .badge {
    background-color: var(--md-sys-color-tertiary-container, #ffd8e4);
    color: var(--md-sys-color-on-tertiary-container, #31111d);
  }
  :host([variant="neutral"]) .badge {
    background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
    color: var(--md-sys-color-on-surface-variant, #49454f);
  }
  :host([variant="error"]) .badge {
    background-color: var(--md-sys-color-error-container, #f9dedc);
    color: var(--md-sys-color-on-error-container, #410e0b);
  }
  .dot {
    display: none;
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    background-color: currentColor;
    flex-shrink: 0;
  }
  :host([dot]) .dot {
    display: inline-block;
  }
`);

/**
 * <md-badge variant="primary|secondary|tertiary|neutral|error" size="sm|md" dot>稳定</md-badge>
 * High-performance status badge using a shared constructable stylesheet.
 */
export class MdBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, BADGE_SHEET);
    const badge = document.createElement("span");
    badge.className = "badge";
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.setAttribute("aria-hidden", "true");
    badge.append(dot, document.createElement("slot"));
    this.shadowRoot.appendChild(badge);
  }
}

if (!customElements.get("md-badge")) {
  customElements.define("md-badge", MdBadge);
}

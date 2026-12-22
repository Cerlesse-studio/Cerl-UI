import { createSheet, adoptStyles } from "../utils/dom.js";

const BADGE_SHEET = createSheet(`
  :host { display: inline-flex; vertical-align: middle; }
  .badge {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: var(--md-sys-shape-corner-full, 9999px);
    background-color: var(--md-sys-color-error, #b3261e);
    color: var(--md-sys-color-on-error, #ffffff);
    font-family: var(--md-sys-typescale-plain-font, inherit);
    font-size: var(--md-sys-typescale-label-small-size, 11px);
    line-height: var(--md-sys-typescale-label-small-line, 16px);
    font-weight: 500;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  :host([variant="primary"]) .badge {
    background-color: var(--md-sys-color-primary-container, #eaddff);
    color: var(--md-sys-color-on-primary-container, #21005d);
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
    background-color: var(--md-sys-color-error, #b3261e);
    color: var(--md-sys-color-on-error, #ffffff);
  }
  .dot {
    display: none;
    width: 6px;
    height: 6px;
    border-radius: var(--md-sys-shape-corner-full, 9999px);
    background-color: currentColor;
    flex-shrink: 0;
  }
  :host([dot]) .dot {
    display: inline-block;
  }
  /* Small badge: 6px error dot, label hidden. Wins over variant colors. */
  :host([size="sm"]) .badge,
  :host([size="small"]) .badge {
    width: 6px;
    min-width: 6px;
    height: 6px;
    padding: 0;
    background-color: var(--md-sys-color-error, #b3261e);
    color: transparent;
    font-size: 0;
    line-height: 0;
    overflow: hidden;
  }
  :host([size="sm"]) .dot,
  :host([size="small"]) .dot {
    display: none;
  }
  :host([size="sm"]) ::slotted(*),
  :host([size="small"]) ::slotted(*) {
    display: none;
  }
`);

/**
 * <md-badge variant="primary|secondary|tertiary|neutral|error" size="sm|md" dot>3</md-badge>
 * Material 3 badge: large (md, default) is 16px high, full corner, error
 * container by default with label-small text; small (sm) is a 6px error dot.
 * size="small|large" are accepted as aliases for sm|md. Named variants keep
 * their container colors at the large size. Uses a shared stylesheet.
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

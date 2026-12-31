import { createSheet, adoptStyles, CerlElement, defineElement } from "../utils/dom.js";

const CARD_SHEET = createSheet(`
  :host { display: block; }
  .card {
    position: relative;
    border-radius: var(--md-sys-shape-corner-medium, 20px);
    padding: 20px;
    border: none;
    color: var(--md-sys-color-on-surface, #1d1b20);
    transition:
      background-color 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }
  .card.interactive {
    cursor: pointer;
  }
  /* M3 state layer: on-surface at hover opacity, above the container
     (and texture) but below the content. */
  .card.interactive::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: var(--md-sys-color-on-surface, #1d1b20);
    opacity: 0;
    pointer-events: none;
    z-index: 0;
    transition: opacity 0.15s ease;
  }
  .card.interactive:hover::after {
    opacity: var(--md-sys-state-hover-opacity, 0.08);
  }
  :host(:focus-visible) .card {
    outline: 2px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: 2px;
  }
  .card.textured::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
    opacity: var(--md-sys-pattern-opacity, 0.10);
    -webkit-mask-image: var(--_card-pattern, var(--md-sys-pattern-active, var(--md-sys-pattern-concentric)));
    mask-image: var(--_card-pattern, var(--md-sys-pattern-active, var(--md-sys-pattern-concentric)));
    -webkit-mask-size: 180px 120px;
    mask-size: 180px 120px;
    -webkit-mask-repeat: repeat;
    mask-repeat: repeat;
    pointer-events: none;
    z-index: 0;
    transition: background-color 0.2s ease;
  }
  .card-body {
    position: relative;
    z-index: 1;
  }
  /* M3 card types. Legacy "tonal" is kept as an alias of "filled". */
  .elevated {
    background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
    box-shadow: var(--md-sys-elevation-1);
  }
  .elevated.interactive:hover {
    box-shadow: var(--md-sys-elevation-2);
  }
  .filled,
  .tonal {
    background-color: var(--md-sys-color-surface-container, #f3edf7);
    box-shadow: none;
  }
  .outlined {
    background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
    border: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
    box-shadow: none;
  }
`);

const VALID_PATTERNS = new Set(["concentric", "arcs", "waves", "diamonds", "capsules", "halftone"]);

/**
 * <md-card variant="elevated|filled|outlined|tonal" textured interactive>
 * Launcher-style card: medium (20px) corners, floating tonal panel,
 * near-borderless, no texture
 * unless `textured` is set. "tonal" is a legacy alias of "filled".
 * High-performance card using a shared constructable stylesheet (zero CSS re-parse per card).
 */
export class MdCard extends CerlElement {
  static get observedAttributes() {
    return ["variant", "textured", "interactive"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, CARD_SHEET);
    this._card = document.createElement("div");
    this._card.setAttribute("part", "card");
    const body = document.createElement("div");
    body.className = "card-body";
    body.appendChild(document.createElement("slot"));
    this._card.appendChild(body);
    this.shadowRoot.appendChild(this._card);
  }

  connectedCallback() {
    this._sync();
  }

  attributeChangedCallback() {
    if (this.isConnected) this._sync();
  }

  _sync() {
    const variant = ["filled","tonal","elevated","outlined"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "filled";
    const texturedAttr = this.getAttribute("textured");
    const textured = this.hasAttribute("textured");
    const interactive = this.hasAttribute("interactive");

    this._card.className = `card ${variant}${textured ? " textured" : ""}${interactive ? " interactive" : ""}`;
    if (interactive && !this.hasAttribute("tabindex")) {
      this.setAttribute("tabindex", "0");
      this._autoTabIndex = true;
    } else if (!interactive && this._autoTabIndex) {
      this.removeAttribute("tabindex");
      this._autoTabIndex = false;
    }
    if (texturedAttr && VALID_PATTERNS.has(texturedAttr)) {
      this._card.style.setProperty("--_card-pattern", `var(--md-sys-pattern-${texturedAttr})`);
    } else {
      this._card.style.removeProperty("--_card-pattern");
    }
  }
}

defineElement("md-card", MdCard);

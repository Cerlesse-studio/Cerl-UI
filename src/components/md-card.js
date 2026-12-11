import { createSheet, adoptStyles } from "../utils/dom.js";

const CARD_SHEET = createSheet(`
  :host { display: block; }
  .card {
    position: relative;
    border-radius: var(--md-sys-shape-corner-large, 16px);
    padding: 20px;
    border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-subtle, rgba(202, 196, 208, 0.55));
    transition:
      background-color 0.25s ease,
      box-shadow 0.22s ease,
      border-color 0.25s ease,
      transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, ease);
  }
  .card.interactive {
    cursor: pointer;
  }
  .card.interactive:hover {
    transform: translateY(-2px);
    box-shadow: var(--md-sys-elevation-2);
    border-color: var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
  }
  .card.interactive:active {
    transform: translateY(0) scale(0.99);
  }
  .card.textured::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
    opacity: 0.08;
    -webkit-mask-image: var(--_card-pattern, var(--md-sys-pattern-active, var(--md-sys-pattern-concentric)));
    mask-image: var(--_card-pattern, var(--md-sys-pattern-active, var(--md-sys-pattern-concentric)));
    -webkit-mask-size: 180px 120px;
    mask-size: 180px 120px;
    -webkit-mask-repeat: repeat;
    mask-repeat: repeat;
    pointer-events: none;
    z-index: 0;
    transition: background-color 0.25s ease;
  }
  .card-body {
    position: relative;
    z-index: 1;
  }
  .filled {
    background-color: var(--md-sys-color-surface-container, #f3edf7);
  }
  .tonal {
    background-color: var(--md-sys-color-surface-container-high, #ece6f0);
    border-color: color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 12%, var(--md-sys-stroke-subtle, rgba(202, 196, 208, 0.55)));
  }
  .elevated {
    background-color: var(--md-sys-color-surface-container-lowest, #ffffff);
    box-shadow: var(--md-sys-elevation-2);
  }
  .outlined {
    background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
    border-color: var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
  }
`);

const VALID_PATTERNS = new Set(["concentric", "arcs", "waves", "diamonds", "capsules"]);

/**
 * <md-card variant="filled|elevated|outlined|tonal" textured interactive>
 * High-performance card using a shared constructable stylesheet (zero CSS re-parse per card).
 */
export class MdCard extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "textured", "interactive"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, CARD_SHEET);
    this._card = document.createElement("div");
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
    const variant = this.getAttribute("variant") || "filled";
    const texturedAttr = this.getAttribute("textured");
    const textured = this.hasAttribute("textured");
    const interactive = this.hasAttribute("interactive");

    this._card.className = `card ${variant}${textured ? " textured" : ""}${interactive ? " interactive" : ""}`;
    if (texturedAttr && VALID_PATTERNS.has(texturedAttr)) {
      this._card.style.setProperty("--_card-pattern", `var(--md-sys-pattern-${texturedAttr})`);
    } else {
      this._card.style.removeProperty("--_card-pattern");
    }
  }
}

if (!customElements.get("md-card")) {
  customElements.define("md-card", MdCard);
}

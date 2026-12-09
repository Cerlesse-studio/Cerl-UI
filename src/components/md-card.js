/**
 * <md-card variant="filled|elevated|outlined|tonal">
 * Cerlesse framed architectural card with crisp 1.5px tonal border and 14px corners.
 */
export class MdCard extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "textured"];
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
    const texturedAttr = this.getAttribute("textured");
    const textured = this.hasAttribute("textured");
    const patternVar =
      texturedAttr && ["concentric", "arcs", "waves", "diamonds", "capsules"].includes(texturedAttr)
        ? `var(--md-sys-pattern-${texturedAttr})`
        : "var(--md-sys-pattern-active, var(--md-sys-pattern-concentric))";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .card {
          position: relative;
          overflow: hidden;
          border-radius: var(--md-sys-shape-corner-large, 16px);
          padding: 20px;
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-subtle, rgba(202, 196, 208, 0.55));
          transition: background-color 0.25s ease, box-shadow 0.2s ease, border-color 0.25s ease;
        }
        .card.textured::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
          opacity: 0.08;
          -webkit-mask-image: ${patternVar};
          mask-image: ${patternVar};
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
      </style>
      <div class="card ${variant} ${textured ? "textured" : ""}">
        <div class="card-body"><slot></slot></div>
      </div>
    `;
  }
}

if (!customElements.get("md-card")) {
  customElements.define("md-card", MdCard);
}

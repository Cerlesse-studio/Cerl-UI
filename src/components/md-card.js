/**
 * <md-card variant="filled|elevated|outlined|tonal">
 * Cerlesse framed architectural card with crisp 1.5px tonal border and 14px corners.
 */
export class MdCard extends HTMLElement {
  static get observedAttributes() {
    return ["variant"];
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
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .card {
          border-radius: var(--md-sys-shape-corner-large, 14px);
          padding: 22px;
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-subtle, rgba(196, 199, 197, 0.55));
          transition: background-color 0.25s ease, box-shadow 0.2s ease, border-color 0.25s ease;
        }
        .filled {
          background-color: var(--md-sys-color-surface-container-low, #f8fafd);
        }
        .tonal {
          background-color: var(--md-sys-color-surface-container, #f0f4f9);
          border-color: color-mix(in srgb, var(--md-sys-color-primary, #0b57d0) 14%, var(--md-sys-stroke-subtle, rgba(196, 199, 197, 0.55)));
        }
        .elevated {
          background-color: var(--md-sys-color-surface, #ffffff);
          box-shadow: var(--md-sys-elevation-1);
        }
        .outlined {
          background-color: var(--md-sys-color-surface, #ffffff);
          border-color: var(--md-sys-stroke-medium, rgba(116, 119, 117, 0.35));
        }
      </style>
      <div class="card ${variant}">
        <slot></slot>
      </div>
    `;
  }
}

if (!customElements.get("md-card")) {
  customElements.define("md-card", MdCard);
}

/** <md-divider inset vertical label="或"></md-divider> */
export class MdDivider extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() {
    const label = this.getAttribute("label");
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; }
      :host([vertical]) { display: inline-flex; align-self: stretch; }
      .line { height: 1px; background: var(--md-sys-color-outline-variant, #cac4d0); }
      :host([inset]) .line { margin-inline: 16px; }
      :host([vertical]) .line { width: 1px; height: auto; min-height: 24px; margin: 0; }
      .with-label { display: flex; align-items: center; gap: 16px; }
      .with-label .line { flex: 1; }
      .label { font-size: var(--md-sys-typescale-label-medium-size, 12px); color: var(--md-sys-color-on-surface-variant, #49454f); }
    </style>
    ${label ? `<div class="with-label" role="separator"><span class="line"></span><span class="label">${label}</span><span class="line"></span></div>`
            : `<div class="line" role="separator"></div>`}`;
  }
}
if (!customElements.get("md-divider")) customElements.define("md-divider", MdDivider);

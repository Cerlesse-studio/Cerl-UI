/** <md-divider inset vertical label="或"></md-divider> */
import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
export class MdDivider extends CerlElement {
  static observedAttributes = ["inset", "vertical", "label"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  _render() {
    const label = this.getAttribute("label");
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; }
      :host([vertical]) { display: inline-flex; align-self: stretch; }
      .line { height: 1px; background: var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent)); }
      :host([inset]) .line { margin-inline: 16px; }
      :host([vertical]) .line { width: 1px; height: auto; min-height: 24px; margin: 0; }
      .with-label { display: flex; align-items: center; gap: 16px; }
      .with-label .line { flex: 1; }
      .label { font-size: var(--md-sys-typescale-label-medium-size, 12px); color: var(--md-sys-color-on-surface-variant, #49454f); }
    </style>
    ${label ? `<div class="with-label" role="separator"><span class="line"></span><span class="label">${escapeHtml(label)}</span><span class="line"></span></div>`
            : `<div class="line" role="separator"></div>`}`;
  }
}
defineElement("md-divider", MdDivider);

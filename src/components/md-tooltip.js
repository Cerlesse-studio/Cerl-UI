/** <md-tooltip text="提示文字" position="top|bottom|left|right"><md-icon-button>…</md-icon-button></md-tooltip> */
import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
export class MdTooltip extends CerlElement {
  static observedAttributes = ["text", "position"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  _render() {
    const pos = this.getAttribute("position") || "top";
    const place = {
      top: "bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%) translateY(4px);",
      bottom: "top: calc(100% + 8px); left: 50%; transform: translateX(-50%) translateY(-4px);",
      left: "right: calc(100% + 8px); top: 50%; transform: translateY(-50%) translateX(4px);",
      right: "left: calc(100% + 8px); top: 50%; transform: translateY(-50%) translateX(-4px);",
    }[pos] || "";
    const shown = { top: "translateX(-50%)", bottom: "translateX(-50%)", left: "translateY(-50%)", right: "translateY(-50%)" }[pos];
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; position: relative; }
      .tip { position: absolute; ${place} z-index: 70; padding: 6px 12px; border-radius: var(--md-sys-shape-corner-small, 14px);
        background: var(--md-sys-color-inverse-surface, #322f35); color: var(--md-sys-color-inverse-on-surface, #f5eff7);
        font-size: var(--md-sys-typescale-label-medium-size, 12px); white-space: nowrap;
        opacity: 0; visibility: hidden; pointer-events: none;
        transition: opacity 180ms ease, transform 340ms var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34,1.56,0.64,1)), visibility 180ms; }
      :host(:hover) .tip, :host(:focus-within) .tip { opacity: 1; visibility: visible; transform: ${shown}; }
      @media (prefers-reduced-motion: reduce) { .tip { transition: opacity 120ms ease; } }
    </style><slot></slot><span class="tip" role="tooltip">${escapeHtml(this.getAttribute("text") || "")}</span>`;
  }
}
defineElement("md-tooltip", MdTooltip);

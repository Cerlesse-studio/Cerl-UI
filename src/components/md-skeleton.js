/** <md-skeleton variant="text|circular|rect" width="100%" height="16"></md-skeleton> */
import { CerlElement, defineElement } from "../utils/dom.js";
export class MdSkeleton extends CerlElement {
  static observedAttributes = ["variant", "width", "height"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  _render() {
    const variant = ["text", "circular", "rect"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "rect";
    // Only plain lengths reach the stylesheet (no CSS injection via attrs).
    const len = (v, fallback) => (/^\d+(\.\d+)?(px|%|rem|em|vw|vh)?$/.test(v || "") ? v : fallback);
    const w = len(this.getAttribute("width"), "100%");
    const h = len(this.getAttribute("height"), variant === "text" ? "14" : variant === "circular" ? w : "80");
    const radius = variant === "circular" ? "50%" : variant === "text" ? "8px" : "var(--md-sys-shape-corner-medium, 20px)";
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; }
      .sk { width: ${/^\d+$/.test(w) ? w + "px" : w}; height: ${/^\d+$/.test(h) ? h + "px" : h};
        border-radius: ${radius}; overflow: hidden; position: relative;
        background: var(--md-sys-color-surface-container-high, #ece6f0); }
      .sk::after { content: ""; position: absolute; inset: 0;
        background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--md-sys-color-surface-container-lowest, #fff) 65%, transparent) 50%, transparent 70%);
        transform: translateX(-100%); animation: shimmer 1.6s var(--md-sys-motion-easing-standard, ease) infinite; }
      @keyframes shimmer { to { transform: translateX(100%); } }
      @media (prefers-reduced-motion: reduce) { .sk::after { animation: none; } }
    </style><div class="sk" aria-hidden="true"></div>`;
  }
}
defineElement("md-skeleton", MdSkeleton);

import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";
/** <md-icon-button variant="standard|filled|tonal|outlined" toggle selected label="收藏">svg</md-icon-button> */
export class MdIconButton extends CerlElement {
  static observedAttributes = ["variant", "selected", "disabled", "label"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { if (!this.shadowRoot.querySelector("button")) this._render(); else this._sync(); }
  attributeChangedCallback() { if (this.shadowRoot.querySelector("button")) this._sync(); }
  get selected() { return this.hasAttribute("selected"); }
  set selected(v) { v ? this.setAttribute("selected", "") : this.removeAttribute("selected"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(v) { v ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }
  focus(options) { this.shadowRoot.querySelector("button")?.focus(options); }
  click() { this.shadowRoot.querySelector("button")?.click(); }
  _sync() {
    // Update in place: rebuilding the button would drop keyboard focus.
    const btn = this.shadowRoot.querySelector("button");
    if (!btn) { this._render(); return; }
    const variant = ["standard","filled","tonal","outlined"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "standard";
    btn.className = `md-pressable ${variant} ${this.selected ? "selected" : ""}`;
    btn.setAttribute("aria-label", this.getAttribute("label") || "图标按钮");
    if (this.hasAttribute("toggle")) btn.setAttribute("aria-pressed", String(this.selected));
    else btn.removeAttribute("aria-pressed");
    btn.disabled = this.hasAttribute("disabled");
  }
  _render() {
    const variant = ["standard","filled","tonal","outlined"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "standard";
    const disabled = this.hasAttribute("disabled");
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; }
      button { position: relative; overflow: hidden; width: 40px; height: 40px; display: grid; place-items: center;
        border: none; border-radius: var(--md-sys-shape-corner-small, 14px); cursor: pointer;
        background: transparent; color: var(--md-sys-color-on-surface-variant, #49454f);
        --md-sys-motion-press-scale: 0.9; }
      button::before { content: ""; position: absolute; inset: 0; background: currentColor; opacity: 0; transition: opacity 150ms ease; }
      button:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
      button:active::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
      button:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: 2px; }
      button:disabled { opacity: var(--md-sys-state-disabled-opacity, 0.38); cursor: default; pointer-events: none; }
      .filled { background: var(--md-sys-color-primary, #6750a4); color: var(--md-sys-color-on-primary, #fff); }
      .tonal { background: var(--md-sys-color-surface-container-high, #ece6f0); color: var(--md-sys-color-on-surface, #1d1b20); }
      .outlined { border: 1px solid var(--md-sys-stroke-medium, color-mix(in srgb, var(--md-sys-color-outline, #79747e) 20%, transparent)); }
      .selected.standard, .selected.outlined { color: var(--md-sys-color-primary, #6750a4); }
      .selected.standard::before, .selected.outlined::before { opacity: 0.12; }
      .selected.filled { background: var(--md-sys-color-primary-container, #eaddff); color: var(--md-sys-color-on-primary-container, #21005d); }
      .selected.tonal { background: var(--md-sys-color-inverse-surface, #322f35); color: var(--md-sys-color-inverse-on-surface, #f5eff7); }
      ::slotted(svg) { width: 24px; height: 24px; position: relative; z-index: 1; }
      ${RIPPLE_STYLES} ${PRESS_STYLES}
    </style>
    <button part="button" class="md-pressable ${variant} ${this.selected ? "selected" : ""}" type="button"
      aria-label="${escapeHtml(this.getAttribute("label") || "图标按钮")}"
      ${this.hasAttribute("toggle") ? `aria-pressed="${this.selected}"` : ""} ${disabled ? "disabled" : ""}><slot></slot></button>`;
    const btn = this.shadowRoot.querySelector("button");
    attachRipple(btn);
    btn.addEventListener("click", () => {
      if (this.hasAttribute("toggle")) {
        this.selected = !this.selected;
        this.dispatchEvent(new CustomEvent("change", { bubbles: true, composed: true, detail: { selected: this.selected } }));
      }
    });
  }
}
defineElement("md-icon-button", MdIconButton);

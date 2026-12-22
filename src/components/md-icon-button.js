import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";
/** <md-icon-button variant="standard|filled|tonal|outlined" toggle selected label="收藏">svg</md-icon-button> */
export class MdIconButton extends HTMLElement {
  static observedAttributes = ["variant", "selected", "disabled", "label"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  get selected() { return this.hasAttribute("selected"); }
  set selected(v) { v ? this.setAttribute("selected", "") : this.removeAttribute("selected"); }
  _render() {
    const variant = this.getAttribute("variant") || "standard";
    const disabled = this.hasAttribute("disabled");
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; }
      button { position: relative; overflow: hidden; width: 40px; height: 40px; display: grid; place-items: center;
        border: none; border-radius: var(--md-sys-shape-corner-small, 8px); cursor: pointer;
        background: transparent; color: var(--md-sys-color-on-surface-variant, #49454f);
        --md-sys-motion-press-scale: 0.9; }
      button::before { content: ""; position: absolute; inset: 0; background: currentColor; opacity: 0; transition: opacity 150ms ease; }
      button:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
      button:active::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
      button:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: 2px; }
      button:disabled { opacity: var(--md-sys-state-disabled-opacity, 0.38); cursor: default; pointer-events: none; }
      .filled { background: var(--md-sys-color-primary, #6750a4); color: var(--md-sys-color-on-primary, #fff); }
      .tonal { background: var(--md-sys-color-secondary-container, #e8def8); color: var(--md-sys-color-on-secondary-container, #1d192b); }
      .outlined { border: 1px solid var(--md-sys-color-outline, #79747e); }
      .selected.standard, .selected.outlined { color: var(--md-sys-color-primary, #6750a4); }
      .selected.standard::before, .selected.outlined::before { opacity: 0.12; }
      .selected.filled { background: var(--md-sys-color-primary-container, #eaddff); color: var(--md-sys-color-on-primary-container, #21005d); }
      .selected.tonal { background: var(--md-sys-color-secondary, #625b71); color: var(--md-sys-color-on-secondary, #fff); }
      ::slotted(svg) { width: 24px; height: 24px; position: relative; z-index: 1; }
      ${RIPPLE_STYLES} ${PRESS_STYLES}
    </style>
    <button class="md-pressable ${variant} ${this.selected ? "selected" : ""}" type="button"
      aria-label="${this.getAttribute("label") || "图标按钮"}"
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
if (!customElements.get("md-icon-button")) customElements.define("md-icon-button", MdIconButton);

import { PRESS_STYLES } from "../utils/ripple.js";
/**
 * <md-menu>
 *   <md-button slot="anchor" variant="tonal">更多</md-button>
 *   <md-menu-item value="edit">编辑</md-menu-item>
 * </md-menu>  → change 事件 detail.value
 */
export class MdMenu extends HTMLElement {
  static observedAttributes = ["open"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() {
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; position: relative; }
      .panel { position: absolute; top: calc(100% + 6px); left: 0; z-index: 60; min-width: 200px;
        padding: 8px; border-radius: var(--md-sys-shape-corner-medium, 12px);
        background: var(--md-sys-color-surface-container, #f3edf7);
        box-shadow: var(--md-sys-elevation-2); opacity: 0; visibility: hidden;
        transform: translateY(-6px) scale(0.97); transform-origin: top left;
        transition: opacity 180ms ease, transform 340ms var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34,1.56,0.64,1)), visibility 180ms; }
      :host([open]) .panel { opacity: 1; visibility: visible; transform: translateY(0) scale(1); }
      @media (prefers-reduced-motion: reduce) { .panel { transition: none; } }
    </style>
    <slot name="anchor"></slot>
    <div class="panel" role="menu"><slot></slot></div>`;
    this.querySelector('[slot="anchor"]')?.addEventListener("click", () => this.toggle());
    this.addEventListener("click", (e) => {
      const item = e.target.closest("md-menu-item");
      if (!item || item.hasAttribute("disabled")) return;
      this.dispatchEvent(new CustomEvent("change", { bubbles: true, composed: true, detail: { value: item.getAttribute("value") || item.textContent.trim() } }));
      this.close();
    });
    this._outside = (e) => { if (!e.composedPath().includes(this)) this.close(); };
    this._esc = (e) => { if (e.key === "Escape") this.close(); };
  }
  disconnectedCallback() { document.removeEventListener("pointerdown", this._outside); document.removeEventListener("keydown", this._esc); }
  toggle() { this.hasAttribute("open") ? this.close() : this.show(); }
  show() { this.setAttribute("open", ""); document.addEventListener("pointerdown", this._outside); document.addEventListener("keydown", this._esc); }
  close() { this.removeAttribute("open"); document.removeEventListener("pointerdown", this._outside); document.removeEventListener("keydown", this._esc); }
}
export class MdMenuItem extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() {
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; }
      button { display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box;
        height: 48px; padding: 0 12px; border: none; border-radius: var(--md-sys-shape-corner-small, 8px);
        background: transparent; font: inherit; font-size: var(--md-sys-typescale-label-large-size, 14px);
        color: var(--md-sys-color-on-surface, #1d1b20); cursor: pointer; text-align: left;
        --md-sys-motion-press-scale: 0.97; }
      button:hover { background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent); }
      button:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: -2px; }
      :host([disabled]) button { opacity: var(--md-sys-state-disabled-opacity, 0.38); pointer-events: none; }
      ::slotted(svg) { width: 20px; height: 20px; flex: none; color: var(--md-sys-color-on-surface-variant, #49454f); }
      ${PRESS_STYLES}
    </style>
    <button class="md-pressable" type="button" role="menuitem"><slot name="icon"></slot><slot></slot></button>`;
  }
}
if (!customElements.get("md-menu")) customElements.define("md-menu", MdMenu);
if (!customElements.get("md-menu-item")) customElements.define("md-menu-item", MdMenuItem);

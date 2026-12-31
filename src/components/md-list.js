import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";
/**
 * <md-list>
 *   <md-list-item headline="标题" supporting="说明" clickable>
 *     <md-avatar slot="leading" name="刘"></md-avatar>
 *     <span slot="trailing">›</span>
 *   </md-list-item>
 * </md-list>
 */
export class MdList extends CerlElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() {
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; background: var(--md-sys-color-surface-container-low, #f7f2fa);
        border-radius: var(--md-sys-shape-corner-medium, 20px); padding: 8px; overflow: hidden; }
      ::slotted(md-divider) { margin: 4px 12px; }
    </style><slot></slot>`;
  }
}
export class MdListItem extends CerlElement {
  static observedAttributes = ["headline", "supporting", "selected", "disabled", "clickable"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  get selected() { return this.hasAttribute("selected"); }
  set selected(v) { v ? this.setAttribute("selected", "") : this.removeAttribute("selected"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(v) { v ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }
  focus(options) { this.shadowRoot.querySelector(".item")?.focus?.(options); }
  _render() {
    const clickable = this.hasAttribute("clickable");
    const disabled = this.hasAttribute("disabled");
    const tag = clickable ? "button" : "div";
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; }
      .item { position: relative; overflow: hidden; display: flex; align-items: center; gap: 16px;
        width: 100%; box-sizing: border-box; min-height: 56px; padding: 10px 16px; border-radius: var(--md-sys-shape-corner-medium, 20px);
        border: none; background: transparent; text-align: left; font: inherit;
        color: var(--md-sys-color-on-surface, #1d1b20); --md-sys-motion-press-scale: 0.99; }
      button.item { cursor: pointer; }
      button.item::before { content: ""; position: absolute; inset: 0; background: currentColor; opacity: 0; transition: opacity 150ms ease; }
      button.item:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
      button.item:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: -2px; }
      :host([selected]) .item { background: var(--md-sys-color-inverse-surface, #322f35); color: var(--md-sys-color-inverse-on-surface, #f5eff7); }
      :host([selected]) .supporting, :host([selected]) ::slotted([slot="trailing"]) { color: inherit; opacity: 0.75; }
      :host([disabled]) .item { opacity: var(--md-sys-state-disabled-opacity, 0.38); pointer-events: none; }
      .texts { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; position: relative; z-index: 1; }
      .headline { font-size: var(--md-sys-typescale-body-large-size, 16px); line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .supporting { font-size: var(--md-sys-typescale-body-medium-size, 14px); color: var(--md-sys-color-on-surface-variant, #49454f);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      ::slotted([slot="leading"]), ::slotted([slot="trailing"]) { position: relative; z-index: 1; flex: none; display: inline-flex; align-items: center; }
      ::slotted([slot="trailing"]) { color: var(--md-sys-color-on-surface-variant, #49454f); font-size: 14px; }
      ${RIPPLE_STYLES} ${PRESS_STYLES}
    </style>
    <${tag} class="item ${clickable ? "md-pressable" : ""}" ${clickable ? 'type="button"' : ""} ${clickable && disabled ? "disabled" : ""} ${disabled ? 'aria-disabled="true"' : ""}>
      <slot name="leading"></slot>
      <span class="texts">
        <span class="headline">${escapeHtml(this.getAttribute("headline") || "")}</span>
        ${this.getAttribute("supporting") ? `<span class="supporting">${escapeHtml(this.getAttribute("supporting"))}</span>` : ""}
      </span>
      <slot name="trailing"></slot>
    </${tag}>`;
    if (clickable) attachRipple(this.shadowRoot.querySelector(".item"));
  }
}
defineElement("md-list", MdList);
defineElement("md-list-item", MdListItem);

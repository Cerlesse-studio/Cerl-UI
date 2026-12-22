import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";
/**
 * <md-list>
 *   <md-list-item headline="标题" supporting="说明" clickable>
 *     <md-avatar slot="leading" name="刘"></md-avatar>
 *     <span slot="trailing">›</span>
 *   </md-list-item>
 * </md-list>
 */
export class MdList extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() {
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; background: var(--md-sys-color-surface-container-low, #f7f2fa);
        border-radius: var(--md-sys-shape-corner-medium, 12px); padding: 8px 0; overflow: hidden; }
      ::slotted(md-divider) { margin-inline: 16px; }
    </style><slot></slot>`;
  }
}
export class MdListItem extends HTMLElement {
  static observedAttributes = ["headline", "supporting", "selected", "disabled"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  _render() {
    const clickable = this.hasAttribute("clickable");
    const tag = clickable ? "button" : "div";
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; }
      .item { position: relative; overflow: hidden; display: flex; align-items: center; gap: 16px;
        width: 100%; box-sizing: border-box; min-height: 56px; padding: 10px 16px;
        border: none; background: transparent; text-align: left; font: inherit;
        color: var(--md-sys-color-on-surface, #1d1b20); --md-sys-motion-press-scale: 0.99; }
      button.item { cursor: pointer; }
      button.item::before { content: ""; position: absolute; inset: 0; background: currentColor; opacity: 0; transition: opacity 150ms ease; }
      button.item:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
      button.item:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: -2px; }
      :host([selected]) .item { background: var(--md-sys-color-secondary-container, #e8def8); color: var(--md-sys-color-on-secondary-container, #1d192b); }
      :host([disabled]) .item { opacity: var(--md-sys-state-disabled-opacity, 0.38); pointer-events: none; }
      .texts { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; position: relative; z-index: 1; }
      .headline { font-size: var(--md-sys-typescale-body-large-size, 16px); line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .supporting { font-size: var(--md-sys-typescale-body-medium-size, 14px); color: var(--md-sys-color-on-surface-variant, #49454f);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      ::slotted([slot="leading"]), ::slotted([slot="trailing"]) { position: relative; z-index: 1; flex: none; display: inline-flex; align-items: center; }
      ::slotted([slot="trailing"]) { color: var(--md-sys-color-on-surface-variant, #49454f); font-size: 14px; }
      ${RIPPLE_STYLES} ${PRESS_STYLES}
    </style>
    <${tag} class="item ${clickable ? "md-pressable" : ""}" ${clickable ? 'type="button"' : ""}>
      <slot name="leading"></slot>
      <span class="texts">
        <span class="headline">${this.getAttribute("headline") || ""}</span>
        ${this.getAttribute("supporting") ? `<span class="supporting">${this.getAttribute("supporting")}</span>` : ""}
      </span>
      <slot name="trailing"></slot>
    </${tag}>`;
    if (clickable) attachRipple(this.shadowRoot.querySelector(".item"));
  }
}
if (!customElements.get("md-list")) customElements.define("md-list", MdList);
if (!customElements.get("md-list-item")) customElements.define("md-list-item", MdListItem);

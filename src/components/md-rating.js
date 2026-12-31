/** <md-rating value="4" max="5" readonly></md-rating> → change 事件 detail.value */
import { CerlElement, defineElement } from "../utils/dom.js";
export class MdRating extends CerlElement {
  static formAssociated = true;
  static observedAttributes = ["value", "max", "readonly", "name", "required", "disabled"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() {
    if (this._defaultValue === undefined) this._defaultValue = this.value;
    this._render();
    this._syncForm();
  }
  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.shadowRoot.firstChild || oldVal === newVal) return;
    // Value/readonly/disabled changes update in place so keyboard
    // focus on a star button is never lost; only max rebuilds.
    if (name === "max") this._render();
    else this._sync();
    this._syncForm();
  }
  get value() { return Number(this.getAttribute("value")) || 0; }
  set value(v) { this.setAttribute("value", String(v)); }
  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get required() { return this.hasAttribute("required"); }
  set required(val) { val ? this.setAttribute("required", "") : this.removeAttribute("required"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(val) { val ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }
  focus(options) { this.shadowRoot.querySelector("button:not([disabled])")?.focus(options); }
  _syncForm() {
    this._setFormValue(this.value ? String(this.value) : null, this.value ? String(this.value) : null);
    if (this.required && !this.value) this._setValidity({ valueMissing: true }, "请选择评分", this.shadowRoot.querySelector("button"));
    else this._clearValidity();
  }
  _formReset() { this.value = this._defaultValue ?? 0; }
  _formRestore(state) { if (state != null) this.value = Number(state); }
  _sync() {
    const max = Number(this.getAttribute("max")) || 5;
    const readonly = this.hasAttribute("readonly");
    const disabled = this.hasAttribute("disabled");
    const wrap = this.shadowRoot.querySelector(".stars");
    if (!wrap) { this._render(); return; }
    wrap.setAttribute("role", readonly ? "img" : "radiogroup");
    wrap.setAttribute("aria-label", `评分 ${this.value} / ${max}`);
    this.shadowRoot.querySelectorAll("button").forEach((b, i) => {
      const filled = i < this.value;
      const path = b.querySelector("path");
      if (path) {
        path.setAttribute("fill", filled ? "var(--cerl-accent, #d99b00)" : "none");
        path.setAttribute("stroke", filled ? "var(--cerl-accent, #d99b00)" : "var(--md-sys-color-outline, #79747e)");
      }
      b.disabled = disabled;
      if (readonly || disabled) b.setAttribute("tabindex", "-1");
      else b.removeAttribute("tabindex");
    });
  }
  _render() {
    const max = Number(this.getAttribute("max")) || 5;
    const readonly = this.hasAttribute("readonly");
    const disabled = this.hasAttribute("disabled");
    const star = (filled) => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"
        fill="${filled ? "var(--cerl-accent, #d99b00)" : "none"}"
        stroke="${filled ? "var(--cerl-accent, #d99b00)" : "var(--md-sys-color-outline, #79747e)"}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; }
      .stars { display: inline-flex; gap: 2px; }
      button { border: none; background: none; padding: 3px; border-radius: var(--md-sys-shape-corner-small, 14px);
        cursor: ${readonly ? "default" : "pointer"}; display: grid; place-items: center;
        transition: transform 340ms var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34,1.56,0.64,1)); }
      ${readonly ? "" : "button:hover { transform: scale(1.18) rotate(-6deg); } button:active { transform: scale(0.88); transition-duration: 120ms; }"}
      button:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: 1px; }
      @media (prefers-reduced-motion: reduce) { button { transition: none; } }
    </style>
    <span class="stars" role="${readonly ? "img" : "radiogroup"}" aria-label="评分 ${this.value} / ${max}">
      ${Array.from({ length: max }, (_, i) =>
        `<button type="button" data-v="${i + 1}" aria-label="${i + 1} 星" ${readonly || disabled ? "tabindex=\"-1\"" : ""} ${disabled ? "disabled" : ""}>${star(i < this.value)}</button>`).join("")}
    </span>`;
    this.shadowRoot.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        if (this.hasAttribute("readonly") || this.hasAttribute("disabled")) return;
        this.value = Number(b.dataset.v);
        this.dispatchEvent(new CustomEvent("change", { bubbles: true, composed: true, detail: { value: this.value } }));
      }));
  }
}
defineElement("md-rating", MdRating);

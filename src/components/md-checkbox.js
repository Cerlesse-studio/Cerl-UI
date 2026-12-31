/**
 * <md-checkbox checked indeterminate disabled>同意设计系统规范</md-checkbox>
 *
 * Material 3 checkbox:
 * - 18x18 box, 6px corners, 2px outline border (transparent fill) unchecked,
 *   primary fill with on-primary check when checked/indeterminate
 * - 40px touch target with 40px circular state layer (hover 8%, press 12%)
 * - Supports checked, indeterminate, disabled, and slotted label
 */
import { upgradeProperty, CerlElement, defineElement } from "../utils/dom.js";

export class MdCheckbox extends CerlElement {
  static formAssociated = true;

  static get observedAttributes() {
    return ["checked", "indeterminate", "disabled", "name", "value", "required"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get checked() {
    return this.hasAttribute("checked");
  }

  set checked(val) {
    if (val) this.setAttribute("checked", "");
    else this.removeAttribute("checked");
  }

  get indeterminate() {
    return this.hasAttribute("indeterminate");
  }

  set indeterminate(val) {
    if (val) this.setAttribute("indeterminate", "");
    else this.removeAttribute("indeterminate");
  }

  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get value() { return this.getAttribute("value") || "on"; }
  set value(val) { this.setAttribute("value", String(val ?? "on")); }
  get required() { return this.hasAttribute("required"); }
  set required(val) { val ? this.setAttribute("required", "") : this.removeAttribute("required"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(val) { val ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }

  focus(options) { this.shadowRoot.querySelector(".wrap")?.focus(options); }

  _syncForm() {
    const on = this.checked && !this.indeterminate;
    this._setFormValue(on ? this.value : null, on ? this.value : null);
    if (this.required && !on) this._setValidity({ valueMissing: true }, "请勾选此项", this.shadowRoot.querySelector(".wrap"));
    else this._clearValidity();
  }

  _formReset() {
    this.indeterminate = this._defaultIndeterminate ?? false;
    this.checked = this._defaultChecked ?? false;
  }
  _formRestore(state) { this.checked = state != null; }

  connectedCallback() {
    upgradeProperty(this, "checked");
    upgradeProperty(this, "indeterminate");
    if (this._defaultChecked === undefined) {
      this._defaultChecked = this.checked;
      this._defaultIndeterminate = this.indeterminate;
    }
    this.render();
    this._syncForm();
  }

  attributeChangedCallback() {
    if (this.isConnected) { this._sync(); this._syncForm(); }
  }

  _sync() {
    const btn = this.shadowRoot.querySelector(".wrap");
    if (!btn) return;
    const isInd = this.indeterminate;
    const isChecked = this.checked;
    btn.classList.toggle("checked", isChecked && !isInd);
    btn.classList.toggle("indeterminate", isInd);
    btn.setAttribute("aria-checked", isInd ? "mixed" : String(isChecked));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; vertical-align: middle; }
        .wrap {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 40px;
          box-sizing: border-box;
          background: none;
          border: none;
          /* 11px inset centers the 18px box in its 40px touch target. */
          padding: 11px 12px 11px 11px;
          margin: 0;
          cursor: pointer;
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 16px;
          line-height: 24px;
          user-select: none;
        }
        .wrap:focus-visible { outline: none; }
        .wrap:focus-visible .box {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .wrap[disabled] { opacity: 0.38; pointer-events: none; }
        .box {
          position: relative;
          z-index: 0;
          width: 18px;
          height: 18px;
          box-sizing: border-box;
          flex-shrink: 0;
          border-radius: 6px;
          background-color: transparent;
          border: 2px solid var(--md-sys-color-outline, #79747e);
          display: grid;
          place-items: center;
          color: var(--md-sys-color-on-primary, #ffffff);
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        /* 40px circular state layer centered on the box. */
        .box::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 40px;
          height: 40px;
          transform: translate(-50%, -50%);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-on-surface, #1d1b20);
          opacity: 0;
          z-index: -1;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .wrap.checked .box::before,
        .wrap.indeterminate .box::before {
          background-color: var(--md-sys-color-primary, #6750a4);
        }
        .wrap:hover:not([disabled]) .box::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
        .wrap:focus-visible .box::before,
        .wrap:active:not([disabled]) .box::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
        .wrap.checked .box,
        .wrap.indeterminate .box {
          background-color: var(--md-sys-color-primary, #6750a4);
          border-color: var(--md-sys-color-primary, #6750a4);
        }
        .icon {
          width: 14px;
          height: 14px;
          opacity: 0;
          transform: scale(0.6);
          transition:
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .wrap.checked .icon-check,
        .wrap.indeterminate .icon-minus {
          opacity: 1;
          transform: scale(1);
        }
        .icon-minus { position: absolute; }
      </style>
      <button class="wrap" type="button" role="checkbox" aria-checked="false">
        <span class="box" part="box" aria-hidden="true">
          <svg class="icon icon-check" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
          <svg class="icon icon-minus" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 12h12"/>
          </svg>
        </span>
        <slot></slot>
      </button>
    `;

    this._sync();
    this.shadowRoot.querySelector(".wrap").addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      if (this.indeterminate) {
        this.indeterminate = false;
        this.checked = true;
      } else {
        this.checked = !this.checked;
      }
      this.dispatchEvent(
        new CustomEvent("change", {
          detail: { checked: this.checked },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

defineElement("md-checkbox", MdCheckbox);

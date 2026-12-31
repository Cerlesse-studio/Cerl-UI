import { CerlElement, defineElement } from "../utils/dom.js";
import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";

/**
 * <md-segmented-option value="day" selected>日视图</md-segmented-option>
 */
export class MdSegmentedOption extends CerlElement {
  static get observedAttributes() {
    return ["selected", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get selected() {
    return this.hasAttribute("selected");
  }

  set selected(val) {
    if (val) this.setAttribute("selected", "");
    else this.removeAttribute("selected");
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.sync();
  }

  sync() {
    const btn = this.shadowRoot.querySelector("button");
    if (!btn) return;
    btn.classList.toggle("selected", this.selected);
    btn.setAttribute("aria-pressed", String(this.selected));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          position: relative;
          flex: 1 1 auto;
        }

        button {
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          flex: 1 1 auto;
          height: 40px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          min-width: 40px;
          padding: 0 16px;
          border: none;
          background-color: transparent;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: var(--md-sys-typescale-label-large-size, 14px);
          line-height: var(--md-sys-typescale-label-large-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        button::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          background-color: currentColor;
          opacity: 0;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
          pointer-events: none;
        }
        button > slot {
          position: relative;
          z-index: 1;
        }
        button:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
        button:focus-visible::before { opacity: var(--md-sys-state-focus-opacity, 0.12); }
        button:active::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
        button:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: -2px;
        }
        button.selected {
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          color: var(--md-sys-color-inverse-on-surface, #f5eff7);
          font-weight: 600;
        }
        button[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        button[disabled]::before { opacity: 0; }
        ${RIPPLE_STYLES}
        ${PRESS_STYLES}
        button { --md-sys-motion-press-scale: 0.97; }
      </style>
      <button class="md-pressable ${this.selected ? "selected" : ""}" type="button" aria-pressed="${this.selected}" ${this.hasAttribute("disabled") ? "disabled" : ""}>
        <slot></slot>
      </button>
    `;

    const btn = this.shadowRoot.querySelector("button");
    attachRipple(btn);
    btn.addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      this.dispatchEvent(
        new CustomEvent("md-segment-select", {
          detail: { value: this.getAttribute("value") || this.textContent.trim(), option: this },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

/**
 * <md-segmented-button>
 * Launcher-style segmented control: pill tray (surface-container, 4px inset,
 * no outline/dividers); the selected segment is an inverse solid pill.
 */
export class MdSegmentedButton extends CerlElement {
  static formAssociated = true;
  static observedAttributes = ["name", "required", "value"];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get required() { return this.hasAttribute("required"); }
  set required(val) { val ? this.setAttribute("required", "") : this.removeAttribute("required"); }

  get value() {
    const selected = this.querySelector("md-segmented-option[selected]");
    return selected ? (selected.getAttribute("value") || selected.textContent.trim()) : (this.getAttribute("value") || "");
  }

  set value(val) {
    const next = String(val ?? "");
    this.querySelectorAll("md-segmented-option").forEach((opt) => {
      opt.selected = (opt.getAttribute("value") || opt.textContent.trim()) === next;
    });
    if (this.getAttribute("value") !== next) this.setAttribute("value", next);
    this._syncForm();
  }

  _syncForm() {
    const value = this.value;
    this._setFormValue(value || null, value || null);
    if (this.required && !value) this._setValidity({ valueMissing: true }, "请选择一项");
    else this._clearValidity();
  }
  _formReset() { this.value = this._defaultValue ?? ""; }
  _formRestore(state) { if (typeof state === "string") this.value = state; }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "value") this.value = newVal || "";
    else this._syncForm();
  }

  connectedCallback() {
    if (this._defaultValue === undefined) {
      const selected = this.querySelector("md-segmented-option[selected]");
      this._defaultValue = selected ? (selected.getAttribute("value") || selected.textContent.trim()) : (this.getAttribute("value") || "");
      if (this._defaultValue && !selected) this.value = this._defaultValue;
    }
    if (!this.shadowRoot.querySelector(".group")) {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: inline-flex; max-width: 100%; }
          .group {
            box-sizing: border-box;
            display: inline-flex;
            align-items: stretch;
            gap: 2px;
            max-width: 100%;
            padding: 4px;
            overflow: hidden;
            background-color: var(--md-sys-color-surface-container, #f3edf7);
            border: none;
            border-radius: var(--md-sys-shape-corner-full, 9999px);
          }
          ::slotted(md-segmented-option) { min-width: 0; }
        </style>
        <div class="group" part="group" role="group">
          <slot></slot>
        </div>
      `;

      this.addEventListener("md-segment-select", (e) => {
        e.stopPropagation();
        const options = this.querySelectorAll("md-segmented-option");
        options.forEach((opt) => {
          opt.selected = opt === e.detail.option;
        });
        if (this.getAttribute("value") !== e.detail.value) this.setAttribute("value", e.detail.value);
        this._syncForm();
        this.dispatchEvent(new CustomEvent("change", { detail: { value: e.detail.value }, bubbles: true, composed: true }));
      });
    }
    this._syncForm();
  }
}

defineElement("md-segmented-option", MdSegmentedOption);
defineElement("md-segmented-button", MdSegmentedButton);

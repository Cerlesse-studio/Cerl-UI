/**
 * <md-text-field variant="filled|outlined" label="..." value="..." placeholder="..." type="text">
 * Launcher-style text field: 56px container, floating label, filled tonal
 * block with 14px corners all round and no underline; focus is a 2px inset
 * primary ring (error ring on error). Outlined keeps a faint stroke.
 */
import { upgradeProperty, CerlElement, defineElement, escapeHtml } from "../utils/dom.js";

export class MdTextField extends CerlElement {
  static formAssociated = true;

  static get observedAttributes() {
    return ["variant", "label", "value", "placeholder", "type", "disabled", "helper", "error", "name", "required", "autocomplete"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get value() {
    return this.shadowRoot.querySelector("input")?.value ?? (this.getAttribute("value") || "");
  }

  set value(val) {
    const next = String(val ?? "");
    if (this.getAttribute("value") !== next) this.setAttribute("value", next);
    const input = this.shadowRoot.querySelector("input");
    if (input && input.value !== next) input.value = next;
    this._syncHasValue();
    this._syncForm();
  }

  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get required() { return this.hasAttribute("required"); }
  set required(val) { val ? this.setAttribute("required", "") : this.removeAttribute("required"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(val) { val ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }

  focus(options) { this.shadowRoot.querySelector("input")?.focus(options); }
  select() { this.shadowRoot.querySelector("input")?.select(); }

  _syncForm() {
    const value = this.value;
    this._setFormValue(value, value);
    const error = this.getAttribute("error") || "";
    if (error) this._setValidity({ customError: true }, error, this.shadowRoot.querySelector("input"));
    else if (this.required && !value) this._setValidity({ valueMissing: true }, "请填写此字段", this.shadowRoot.querySelector("input"));
    else this._clearValidity();
  }

  _formReset() { this.value = this._defaultValue ?? ""; }
  _formRestore(state) { if (typeof state === "string") this.value = state; }

  connectedCallback() {
    upgradeProperty(this, "value");
    if (this._defaultValue === undefined) this._defaultValue = this.getAttribute("value") || "";
    this.render();
    this._syncForm();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "value") {
      const input = this.shadowRoot.querySelector("input");
      if (input && input.value !== newVal) input.value = newVal || "";
      this._syncHasValue();
      this._syncForm();
      return;
    }
    this.render();
  }

  _syncHasValue() {
    const field = this.shadowRoot.querySelector(".field");
    const input = this.shadowRoot.querySelector("input");
    if (field && input) field.classList.toggle("has-value", input.value.length > 0);
  }

  render() {
    const variant = this.getAttribute("variant") === "outlined" ? "outlined" : "filled";
    const label = this.getAttribute("label") || "";
    const value = this.getAttribute("value") || "";
    const placeholder = this.getAttribute("placeholder") || "";
    const type = this.getAttribute("type") || "text";
    const helper = this.getAttribute("helper") || "";
    const error = this.getAttribute("error") || "";
    const disabled = this.hasAttribute("disabled");
    const hasError = Boolean(error);

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }
        .field { width: 100%; }
        .control {
          position: relative;
          height: 56px;
          box-sizing: border-box;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .filled .control {
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          border-radius: var(--md-sys-shape-corner-small, 14px);
          border: none;
        }
        .filled:not(.is-error):not(.is-disabled) .control:hover {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), var(--md-sys-color-surface-container-high, #ece6f0));
        }
        .filled .control:focus-within {
          box-shadow: inset 0 0 0 2px var(--md-sys-color-primary, #6750a4);
        }
        .outlined .control {
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
          border-radius: var(--md-sys-shape-corner-small, 14px);
          border: 1px solid var(--md-sys-stroke-medium, color-mix(in srgb, var(--md-sys-color-outline, #79747e) 20%, transparent));
        }
        .outlined:not(.is-error):not(.is-disabled) .control:hover {
          border-color: var(--md-sys-stroke-accent, color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 18%, transparent));
        }
        .outlined .control:focus-within {
          border-color: transparent;
          box-shadow: inset 0 0 0 2px var(--md-sys-color-primary, #6750a4);
        }
        .filled.is-error .control { box-shadow: inset 0 0 0 1px var(--md-sys-color-error, #b3261e); }
        .filled.is-error .control:focus-within { box-shadow: inset 0 0 0 2px var(--md-sys-color-error, #b3261e); }
        .outlined.is-error .control { border-color: var(--md-sys-color-error, #b3261e); }
        .outlined.is-error .control:focus-within { border-color: transparent; box-shadow: inset 0 0 0 2px var(--md-sys-color-error, #b3261e); }
        .input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          padding: 0 16px;
          box-sizing: border-box;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 16px;
          line-height: 24px;
          color: var(--md-sys-color-on-surface, #1d1b20);
          caret-color: var(--md-sys-color-primary, #6750a4);
          background: transparent;
          border: none;
          outline: none;
        }
        .has-label .input { padding: 24px 16px 8px; }
        .is-error .input { caret-color: var(--md-sys-color-error, #b3261e); }
        .input::placeholder {
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        /* Placeholder would collide with the resting label; reveal it on focus. */
        .has-label .input::placeholder { opacity: 0; }
        .has-label .control:focus-within .input::placeholder { opacity: 1; }
        .label {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          max-width: calc(100% - 32px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          pointer-events: none;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 16px;
          line-height: 24px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          transition:
            top var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            font-size var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            line-height var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .field:focus-within .label,
        .field.has-value .label {
          top: 8px;
          transform: translateY(0);
          font-size: 12px;
          line-height: 16px;
        }
        .outlined:focus-within .label,
        .outlined.has-value .label {
          top: 0;
          left: 12px;
          transform: translateY(-50%);
          padding: 0 4px;
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
          border-radius: var(--md-sys-shape-corner-extra-small, 10px);
        }
        .field:focus-within .label { color: var(--md-sys-color-primary, #6750a4); }
        .field.is-error .label,
        .field.is-error:focus-within .label { color: var(--md-sys-color-error, #b3261e); }
        .field.is-disabled { opacity: 0.38; pointer-events: none; }
        .supporting {
          display: block;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 12px;
          line-height: 16px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          padding: 4px 16px 0;
        }
        .is-error .supporting { color: var(--md-sys-color-error, #b3261e); }
      </style>
      <div class="field ${variant} ${label ? "has-label" : ""} ${value ? "has-value" : ""} ${hasError ? "is-error" : ""} ${disabled ? "is-disabled" : ""}">
        <div class="control" part="control">
          <input
            class="input"
            type="${escapeHtml(type)}"
            value="${escapeHtml(value)}"
            placeholder="${escapeHtml(placeholder)}"
            aria-label="${escapeHtml(label || placeholder)}"
            aria-invalid="${hasError}"
            ${disabled ? "disabled" : ""}
          />
          ${label ? `<label class="label">${escapeHtml(label)}</label>` : ""}
        </div>
        ${error || helper ? `<span class="supporting">${escapeHtml(error || helper)}</span>` : ""}
      </div>
    `;

    const input = this.shadowRoot.querySelector("input");
    input.addEventListener("input", (e) => {
      e.stopPropagation();
      this._syncHasValue();
      this._syncForm();
      this.dispatchEvent(new CustomEvent("input", { detail: { value: input.value }, bubbles: true, composed: true }));
    });
    input.addEventListener("change", (e) => {
      e.stopPropagation();
      this.dispatchEvent(new CustomEvent("change", { detail: { value: input.value }, bubbles: true, composed: true }));
    });
  }
}

defineElement("md-text-field", MdTextField);

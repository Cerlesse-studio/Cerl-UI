/**
 * <md-text-field variant="filled|outlined" label="..." value="..." placeholder="..." type="text">
 * Material 3 text field: 56px container, floating label, filled bottom
 * indicator line / outlined border (2px primary on focus, error on error).
 */
import { upgradeProperty } from "../utils/dom.js";

export class MdTextField extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "label", "value", "placeholder", "type", "disabled", "helper", "error"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get value() {
    return this.shadowRoot.querySelector("input")?.value ?? (this.getAttribute("value") || "");
  }

  set value(val) {
    this.setAttribute("value", val);
    const input = this.shadowRoot.querySelector("input");
    if (input) input.value = val;
    this._syncHasValue();
  }

  connectedCallback() {
    upgradeProperty(this, "value");
    this.render();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "value") {
      const input = this.shadowRoot.querySelector("input");
      if (input && input.value !== newVal) input.value = newVal || "";
      this._syncHasValue();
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
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border-radius: var(--md-sys-shape-corner-extra-small, 4px) var(--md-sys-shape-corner-extra-small, 4px) 0 0;
          border-bottom: 1px solid var(--md-sys-color-on-surface-variant, #49454f);
        }
        .filled:not(.is-error):not(.is-disabled) .control:hover {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), var(--md-sys-color-surface-container-highest, #e6e0e9));
          border-bottom-color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .filled .control:focus-within {
          border-bottom: 2px solid var(--md-sys-color-primary, #6750a4);
        }
        .outlined .control {
          background-color: transparent;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          border: 1px solid var(--md-sys-color-outline, #79747e);
        }
        .outlined:not(.is-error):not(.is-disabled) .control:hover {
          border-color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .outlined .control:focus-within {
          border: 2px solid var(--md-sys-color-primary, #6750a4);
        }
        .filled.is-error .control { border-bottom-color: var(--md-sys-color-error, #b3261e); }
        .filled.is-error .control:focus-within { border-bottom: 2px solid var(--md-sys-color-error, #b3261e); }
        .outlined.is-error .control { border-color: var(--md-sys-color-error, #b3261e); }
        .outlined.is-error .control:focus-within { border: 2px solid var(--md-sys-color-error, #b3261e); }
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
          background-color: var(--md-sys-color-surface, #fef7ff);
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
        <div class="control">
          <input
            class="input"
            type="${type}"
            value="${value}"
            placeholder="${placeholder}"
            aria-label="${label || placeholder}"
            aria-invalid="${hasError}"
            ${disabled ? "disabled" : ""}
          />
          ${label ? `<label class="label">${label}</label>` : ""}
        </div>
        ${error || helper ? `<span class="supporting">${error || helper}</span>` : ""}
      </div>
    `;

    const input = this.shadowRoot.querySelector("input");
    input.addEventListener("input", (e) => {
      e.stopPropagation();
      this._syncHasValue();
      this.dispatchEvent(new CustomEvent("input", { detail: { value: input.value }, bubbles: true, composed: true }));
    });
    input.addEventListener("change", (e) => {
      e.stopPropagation();
      this.dispatchEvent(new CustomEvent("change", { detail: { value: input.value }, bubbles: true, composed: true }));
    });
  }
}

if (!customElements.get("md-text-field")) {
  customElements.define("md-text-field", MdTextField);
}

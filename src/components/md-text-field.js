/**
 * <md-text-field variant="filled|outlined" label="..." value="..." placeholder="..." type="text">
 * Cerlesse full-framed 10px rounded-rectangle text field with crisp 1.5px stroke and stacked label.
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
      return;
    }
    this.render();
  }

  render() {
    const variant = this.getAttribute("variant") || "filled";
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
        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 100%;
        }
        .label {
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          transition: color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .field:focus-within .label {
          color: var(--md-sys-color-primary, #6750a4);
        }
        .field.is-error .label {
          color: var(--md-sys-color-error, #b3261e);
        }
        .input {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          box-sizing: border-box;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.94rem;
          color: var(--md-sys-color-on-surface, #1d1b20);
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: var(--md-sys-stroke-width, 1px) solid transparent;
          outline: none;
          transition:
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .input::placeholder {
          color: color-mix(in srgb, var(--md-sys-color-on-surface-variant, #49454f) 72%, transparent);
        }
        .filled .input {
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
        }
        .filled .input:hover:not(:focus):not([disabled]) {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) 6%, var(--md-sys-color-surface-container-highest, #e6e0e9));
        }
        .outlined .input {
          background-color: var(--md-sys-color-surface-container-lowest, #ffffff);
          border-color: var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
        }
        .input:focus {
          border-color: color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 75%, transparent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 14%, transparent);
        }
        .is-error .input {
          border-color: var(--md-sys-color-error, #b3261e);
        }
        .is-error .input:focus {
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--md-sys-color-error, #b3261e) 16%, transparent);
        }
        .input[disabled] { opacity: 0.38; pointer-events: none; }
        .supporting {
          font-size: 0.76rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          line-height: 1.4;
          padding-left: 2px;
        }
        .is-error .supporting {
          color: var(--md-sys-color-error, #b3261e);
          font-weight: 500;
        }
      </style>
      <div class="field ${variant} ${hasError ? "is-error" : ""}">
        ${label ? `<label class="label">${label}</label>` : ""}
        <input
          class="input"
          type="${type}"
          value="${value}"
          placeholder="${placeholder}"
          aria-invalid="${hasError}"
          ${disabled ? "disabled" : ""}
        />
        ${error || helper ? `<span class="supporting">${error || helper}</span>` : ""}
      </div>
    `;

    const input = this.shadowRoot.querySelector("input");
    input.addEventListener("input", (e) => {
      e.stopPropagation();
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

/**
 * <md-text-field variant="filled|outlined" label="..." value="..." placeholder="..." type="text">
 * Cerlesse full-framed 10px rounded-rectangle text field with crisp 1.5px stroke and stacked label.
 */
export class MdTextField extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "label", "value", "placeholder", "type", "disabled"];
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
    const disabled = this.hasAttribute("disabled");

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
          color: var(--md-sys-color-on-surface-variant, #444746);
          transition: color 0.18s;
        }
        .field:focus-within .label {
          color: var(--md-sys-color-primary, #0b57d0);
        }
        .input {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          box-sizing: border-box;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.94rem;
          color: var(--md-sys-color-on-surface, #1f1f1f);
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-subtle, rgba(196, 199, 197, 0.55));
          outline: none;
          transition: border-color 0.18s, background-color 0.18s, box-shadow 0.18s;
        }
        .filled .input {
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
        }
        .outlined .input {
          background-color: var(--md-sys-color-surface-container-lowest, #ffffff);
          border-color: var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
        }
        .input:focus {
          border-color: color-mix(in srgb, var(--md-sys-color-primary, #0b57d0) 70%, transparent);
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--md-sys-color-primary, #0b57d0) 12%, transparent);
        }
        .input[disabled] { opacity: 0.38; pointer-events: none; }
      </style>
      <div class="field ${variant}">
        ${label ? `<label class="label">${label}</label>` : ""}
        <input
          class="input"
          type="${type}"
          value="${value}"
          placeholder="${placeholder}"
          ${disabled ? "disabled" : ""}
        />
      </div>
    `;

    const input = this.shadowRoot.querySelector("input");
    input.addEventListener("input", () => {
      this.dispatchEvent(new CustomEvent("input", { detail: { value: input.value }, bubbles: true, composed: true }));
    });
    input.addEventListener("change", () => {
      this.dispatchEvent(new CustomEvent("change", { detail: { value: input.value }, bubbles: true, composed: true }));
    });
  }
}

if (!customElements.get("md-text-field")) {
  customElements.define("md-text-field", MdTextField);
}

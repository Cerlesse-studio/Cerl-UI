/**
 * <md-slider min="0" max="100" value="72" label="连续滑块"></md-slider>
 * Cerlesse framed track with vertical rounded-rectangle handle (14x22px, 1.5px stroke).
 */
import { upgradeProperty } from "../utils/dom.js";

export class MdSlider extends HTMLElement {
  static get observedAttributes() {
    return ["min", "max", "value", "step", "label", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get value() {
    return Number(this.shadowRoot.querySelector("input")?.value ?? this.getAttribute("value") ?? 0);
  }

  set value(val) {
    this.setAttribute("value", String(val));
    const input = this.shadowRoot.querySelector("input");
    if (input) input.value = String(val);
    const readout = this.shadowRoot.querySelector(".val");
    if (readout) readout.textContent = `${val}%`;
  }

  connectedCallback() {
    upgradeProperty(this, "value");
    this.render();
  }

  render() {
    const min = this.getAttribute("min") || "0";
    const max = this.getAttribute("max") || "100";
    const value = this.getAttribute("value") || "50";
    const step = this.getAttribute("step") || "1";
    const label = this.getAttribute("label") || "";
    const disabled = this.hasAttribute("disabled");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }
        .header {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 8px;
        }
        .label { color: var(--md-sys-color-on-surface-variant, #444746); }
        .val {
          font-family: var(--md-sys-typescale-mono-font, monospace);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--md-sys-color-on-primary-container, #21005d);
          background-color: var(--md-sys-color-primary-container, #eaddff);
          padding: 2px 8px;
          border-radius: 5px;
          border: none;
        }
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 4px;
          background: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: none;
          outline: none;
          cursor: pointer;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 22px;
          border-radius: 4px;
          background: var(--md-sys-color-primary, #6750a4);
          border: none;
          cursor: pointer;
          transition: transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        input[type="range"]:active::-webkit-slider-thumb {
          transform: scaleX(0.88) scaleY(1.18);
        }
        input[type="range"]::-moz-range-thumb {
          width: 14px;
          height: 22px;
          border-radius: 4px;
          background: var(--md-sys-color-primary, #6750a4);
          border: none;
          cursor: pointer;
          transition: transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
      </style>
      ${label ? `<div class="header"><span class="label">${label}</span><span class="val">${value}%</span></div>` : ""}
      <input type="range" min="${min}" max="${max}" value="${value}" step="${step}" ${disabled ? "disabled" : ""} aria-label="${label || "滑块"}" />
    `;

    const input = this.shadowRoot.querySelector("input");
    const readout = this.shadowRoot.querySelector(".val");
    input.addEventListener("input", () => {
      if (readout) readout.textContent = `${input.value}%`;
      this.dispatchEvent(new CustomEvent("input", { detail: { value: Number(input.value) }, bubbles: true, composed: true }));
    });
  }
}

if (!customElements.get("md-slider")) {
  customElements.define("md-slider", MdSlider);
}

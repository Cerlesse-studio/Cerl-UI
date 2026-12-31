/**
 * <md-slider min="0" max="100" value="72" label="连续滑块"></md-slider>
 * Material 3 slider: 4px track (active primary / inactive
 * surface-container-highest) with a gap around the 4x44px full-radius
 * handle, 40px state layer, 2px stop indicators on discrete steps,
 * inverse-surface value readout.
 */
import { upgradeProperty, CerlElement, defineElement, escapeHtml } from "../utils/dom.js";

export class MdSlider extends CerlElement {
  static formAssociated = true;

  static get observedAttributes() {
    return ["min", "max", "value", "step", "label", "disabled", "name"];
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
    this._sync();
  }

  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(val) { val ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }

  focus(options) { this.shadowRoot.querySelector("input")?.focus(options); }

  _syncForm() { this._setFormValue(String(this.value), String(this.value)); }
  _formReset() { this.value = this._defaultValue ?? 50; }
  _formRestore(state) { if (state != null) this.value = Number(state); }

  connectedCallback() {
    upgradeProperty(this, "value");
    if (this._defaultValue === undefined) this._defaultValue = Number(this.getAttribute("value") ?? 50);
    this.render();
    this._syncForm();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "value") {
      const input = this.shadowRoot.querySelector("input");
      if (input && input.value !== newVal) input.value = newVal || "0";
      this._sync();
      this._syncForm();
      return;
    }
    this.render();
  }

  _percent() {
    const min = Number(this.getAttribute("min") || 0);
    const max = Number(this.getAttribute("max") || 100);
    const input = this.shadowRoot.querySelector("input");
    const value = Number(input?.value ?? this.getAttribute("value") ?? 50);
    if (!(max > min)) return 0;
    return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  }

  _sync() {
    const pct = this._percent();
    this.style.setProperty("--_pct", `${pct}%`);
    this.style.setProperty("--_frac", String(pct / 100));
    const input = this.shadowRoot.querySelector("input");
    const readout = this.shadowRoot.querySelector(".val");
    if (readout && input) readout.textContent = `${input.value}%`;
    this.shadowRoot.querySelectorAll(".stop").forEach((dot) => {
      dot.classList.toggle("active", Number(dot.dataset.pct) < pct);
      dot.classList.toggle("current", Math.abs(Number(dot.dataset.pct) - pct) < 0.01);
    });
  }

  render() {
    const min = this.getAttribute("min") || "0";
    const max = this.getAttribute("max") || "100";
    const value = this.getAttribute("value") || "50";
    const step = this.getAttribute("step") || "1";
    const label = this.getAttribute("label") || "";
    const disabled = this.hasAttribute("disabled");

    // Stop indicators only for genuinely discrete sliders (2-21 stops);
    // a 0-100/step-1 slider is continuous and gets none.
    const stopCount = Math.round((Number(max) - Number(min)) / Number(step)) + 1;
    const stops =
      Number(step) > 0 && stopCount >= 2 && stopCount <= 21
        ? Array.from({ length: stopCount }, (_, i) => (i / (stopCount - 1)) * 100)
        : [];

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; --_pct: 50%; --_frac: 0.5; }
        :host([disabled]) { opacity: 0.38; }
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 4px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
        }
        .label {
          font-size: 14px;
          line-height: 20px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .val {
          font-size: 12px;
          line-height: 16px;
          font-weight: 500;
          color: var(--md-sys-color-inverse-on-surface, #f4eff4);
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          padding: 4px 8px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
        }
        .slider-wrap {
          position: relative;
          height: 44px;
        }
        /* 40px state layer centered on the handle. */
        .slider-wrap::before {
          content: "";
          position: absolute;
          left: calc(2px + var(--_frac) * (100% - 4px));
          top: 50%;
          width: 40px;
          height: 40px;
          transform: translate(-50%, -50%);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-primary, #6750a4);
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .slider-wrap:hover::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
        .slider-wrap:has(input:focus-visible)::before,
        .slider-wrap:has(input:active)::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
        :host([disabled]) .slider-wrap::before { opacity: 0; }
        .stop {
          position: absolute;
          z-index: 2;
          top: 50%;
          width: 2px;
          height: 2px;
          transform: translate(-50%, -50%);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-on-surface-variant, #49454f);
          pointer-events: none;
        }
        .stop.active { background-color: var(--md-sys-color-on-primary, #ffffff); }
        .stop.current { opacity: 0; }
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          position: relative;
          z-index: 1;
          width: 100%;
          height: 44px;
          margin: 0;
          background: transparent;
          border: none;
          outline: none;
          cursor: pointer;
        }
        input[type="range"]:disabled { cursor: default; }
        /* Track painted as one gradient so the active/inactive segments
           leave a gap around the handle (handle half-width 2px + 4px). */
        input[type="range"]::-webkit-slider-runnable-track {
          height: 4px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background: linear-gradient(
            to right,
            var(--md-sys-color-primary, #6750a4) 0,
            var(--md-sys-color-primary, #6750a4) calc(var(--_pct) - 6px),
            transparent calc(var(--_pct) - 6px),
            transparent calc(var(--_pct) + 6px),
            var(--md-sys-color-surface-container-highest, #e6e0e9) calc(var(--_pct) + 6px),
            var(--md-sys-color-surface-container-highest, #e6e0e9) 100%
          );
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 4px;
          height: 44px;
          margin-top: -20px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background: var(--md-sys-color-primary, #6750a4);
          border: none;
          cursor: pointer;
          transition: width var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        input[type="range"]:active::-webkit-slider-thumb { width: 2px; }
        input[type="range"]::-moz-range-track {
          height: 4px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background: linear-gradient(
            to right,
            var(--md-sys-color-primary, #6750a4) 0,
            var(--md-sys-color-primary, #6750a4) calc(var(--_pct) - 6px),
            transparent calc(var(--_pct) - 6px),
            transparent calc(var(--_pct) + 6px),
            var(--md-sys-color-surface-container-highest, #e6e0e9) calc(var(--_pct) + 6px),
            var(--md-sys-color-surface-container-highest, #e6e0e9) 100%
          );
        }
        input[type="range"]::-moz-range-thumb {
          width: 4px;
          height: 44px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background: var(--md-sys-color-primary, #6750a4);
          border: none;
          cursor: pointer;
        }
        input[type="range"]:active::-moz-range-thumb { width: 2px; }
      </style>
      ${label ? `<div class="header"><span class="label">${escapeHtml(label)}</span><span class="val">${value}%</span></div>` : ""}
      <div class="slider-wrap">
        ${stops.map((pct) => `<span class="stop" data-pct="${pct}" style="left: calc(2px + ${pct / 100} * (100% - 4px))"></span>`).join("")}
        <input type="range" min="${min}" max="${max}" value="${value}" step="${step}" ${disabled ? "disabled" : ""} aria-label="${escapeHtml(label || "滑块")}" />
      </div>
    `;

    const input = this.shadowRoot.querySelector("input");
    this._sync();
    input.addEventListener("input", () => {
      this._sync();
      this._syncForm();
      this.dispatchEvent(new CustomEvent("input", { detail: { value: Number(input.value) }, bubbles: true, composed: true }));
    });
  }
}

defineElement("md-slider", MdSlider);

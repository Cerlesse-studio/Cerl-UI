/**
 * <md-select label="选择主题" value="mono" placeholder="请选择">
 *   <option value="mono">Monochrome 黑白</option>
 *   <option value="amber">Amber Gold 琥珀黄</option>
 * </md-select>
 *
 * Launcher-style filled select, aligned with md-text-field:
 * - 56px tonal trigger (surface-container-high, 14px corners all round,
 *   no underline, 2px inset primary ring when open/focused), floating label
 * - Menu: surface-container-high, medium (20px) corners, soft elevation-2,
 *   48px options with 14px corners, inverse solid selected option
 * - Full keyboard navigation (ArrowUp / ArrowDown / Enter / Escape)
 */
import { upgradeProperty, CerlElement, defineElement } from "../utils/dom.js";

export class MdSelect extends CerlElement {
  static formAssociated = true;

  static get observedAttributes() {
    return ["label", "value", "placeholder", "disabled", "helper", "name", "required"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._open = false;
    this._options = [];
    this._activeIndex = -1;
    this._mutationObserver = null;

    this._onDocClick = (e) => {
      if (!this._open) return;
      const path = e.composedPath();
      if (!path.includes(this)) this._setOpen(false);
    };
    this._onDocKeyDown = (e) => {
      if (!this._open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        this._setOpen(false);
        this.shadowRoot.querySelector(".trigger")?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        this._moveActive(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        this._moveActive(-1);
      } else if (e.key === "Enter" || e.key === " ") {
        if (this._activeIndex >= 0 && this._options[this._activeIndex]) {
          e.preventDefault();
          this._selectValue(this._options[this._activeIndex].value);
        }
      }
    };
  }

  get value() {
    return this.getAttribute("value") || "";
  }

  set value(val) {
    this.setAttribute("value", val ?? "");
    this._syncForm();
  }

  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get required() { return this.hasAttribute("required"); }
  set required(val) { val ? this.setAttribute("required", "") : this.removeAttribute("required"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(val) { val ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }

  focus(options) { this.shadowRoot.querySelector(".trigger")?.focus(options); }

  _syncForm() {
    this._setFormValue(this.value, this.value);
    if (this.required && !this.value) this._setValidity({ valueMissing: true }, "请选择一项", this.shadowRoot.querySelector(".trigger"));
    else this._clearValidity();
  }
  _formReset() { this.value = this._defaultValue ?? ""; }
  _formRestore(state) { if (typeof state === "string") this.value = state; }

  set options(list) {
    if (Array.isArray(list)) {
      this._customOptions = list.map((item) =>
        typeof item === "string" ? { value: item, label: item } : { value: String(item.value ?? ""), label: String(item.label ?? item.value ?? "") }
      );
      if (this.isConnected) this.render();
    }
  }

  connectedCallback() {
    upgradeProperty(this, "options");
    upgradeProperty(this, "value");
    if (this._defaultValue === undefined) this._defaultValue = this.getAttribute("value") || "";
    this._readOptions();
    this.render();
    this._syncForm();
    document.addEventListener("click", this._onDocClick);
    document.addEventListener("keydown", this._onDocKeyDown);
    if (!this._mutationObserver && typeof MutationObserver !== "undefined") {
      this._mutationObserver = new MutationObserver(() => {
        if (!this._customOptions && this.isConnected) {
          this._readOptions();
          this.render();
        }
      });
      this._mutationObserver.observe(this, { childList: true, subtree: true, characterData: true });
    }
  }

  disconnectedCallback() {
    document.removeEventListener("click", this._onDocClick);
    document.removeEventListener("keydown", this._onDocKeyDown);
    if (this._mutationObserver) {
      this._mutationObserver.disconnect();
      this._mutationObserver = null;
    }
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    this._readOptions();
    this.render();
    this._syncForm();
  }

  _readOptions() {
    if (this._customOptions) {
      this._options = this._customOptions;
      return;
    }
    const domOptions = Array.from(this.querySelectorAll("option"));
    this._options = domOptions.map((opt) => ({
      value: opt.getAttribute("value") ?? opt.textContent.trim(),
      label: opt.textContent.trim(),
      disabled: opt.hasAttribute("disabled"),
    }));
  }

  _escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  _setOpen(next) {
    if (this.hasAttribute("disabled") && next) return;
    this._open = Boolean(next);
    const wrap = this.shadowRoot.querySelector(".select-wrap");
    const trigger = this.shadowRoot.querySelector(".trigger");
    if (wrap) wrap.classList.toggle("open", this._open);
    if (trigger) trigger.setAttribute("aria-expanded", String(this._open));
    if (this._open) {
      const idx = this._options.findIndex((o) => o.value === this.value);
      this._activeIndex = idx >= 0 ? idx : 0;
      this._syncHighlight();
    }
  }

  _moveActive(delta) {
    if (!this._options.length) return;
    this._activeIndex = (this._activeIndex + delta + this._options.length) % this._options.length;
    this._syncHighlight();
  }

  _syncHighlight() {
    this.shadowRoot.querySelectorAll(".option").forEach((el, idx) => {
      el.classList.toggle("focused", idx === this._activeIndex);
    });
  }

  _selectValue(val) {
    const prev = this.value;
    this.setAttribute("value", val);
    this._setOpen(false);
    this.shadowRoot.querySelector(".trigger")?.focus();
    if (prev !== val) {
      const matched = this._options.find((o) => o.value === val);
      this.dispatchEvent(
        new CustomEvent("change", {
          detail: { value: val, label: matched?.label || val },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  render() {
    this._readOptions();
    const label = this.getAttribute("label") || "";
    const placeholder = this.getAttribute("placeholder") || "请选择";
    const helper = this.getAttribute("helper") || "";
    const disabled = this.hasAttribute("disabled");
    const current = this._options.find((o) => o.value === this.value);

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; position: relative; }
        .field { width: 100%; }
        .field.is-disabled { opacity: 0.38; pointer-events: none; }
        .select-wrap { position: relative; width: 100%; }
        .trigger {
          width: 100%;
          height: 56px;
          box-sizing: border-box;
          padding: 0 12px 0 16px;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          border: none;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          cursor: pointer;
          text-align: left;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .trigger:hover:not([disabled]) {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), var(--md-sys-color-surface-container-high, #ece6f0));
        }
        .trigger:focus-visible,
        .select-wrap.open .trigger {
          outline: none;
          box-shadow: inset 0 0 0 2px var(--md-sys-color-primary, #6750a4);
        }
        .texts {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
        }
        .label {
          font-size: 12px;
          line-height: 16px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          transition: color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .trigger:focus-visible .label,
        .select-wrap.open .label {
          color: var(--md-sys-color-primary, #6750a4);
        }
        .value-text {
          font-size: 16px;
          line-height: 24px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .placeholder { color: var(--md-sys-color-on-surface-variant, #49454f); }
        .chevron {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          transition: transform var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .select-wrap.open .chevron {
          transform: rotate(180deg);
          color: var(--md-sys-color-primary, #6750a4);
        }
        .menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          z-index: 120;
          padding: 8px;
          border-radius: var(--md-sys-shape-corner-medium, 20px);
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          box-shadow: var(--md-sys-elevation-2);
          display: flex;
          flex-direction: column;
          max-height: 288px;
          overflow-y: auto;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-4px);
          pointer-events: none;
          transition:
            transform var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            visibility 0s linear 150ms;
        }
        .select-wrap.open .menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          pointer-events: auto;
          transition:
            transform var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            visibility 0s linear 0s;
        }
        .option {
          width: 100%;
          height: 48px;
          box-sizing: border-box;
          padding: 0 14px;
          border: none;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          background: transparent;
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 16px;
          line-height: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          cursor: pointer;
          text-align: left;
          transition: background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .option:hover,
        .option.focused {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .option:active {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-pressed-opacity, 0.12) * 100%), transparent);
        }
        .option.selected {
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          color: var(--md-sys-color-inverse-on-surface, #f5eff7);
          font-weight: 600;
        }
        .option.selected:hover,
        .option.selected.focused {
          background-color: color-mix(in srgb, var(--md-sys-color-inverse-on-surface, #f5eff7) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), var(--md-sys-color-inverse-surface, #322f35));
        }
        .option[disabled] { opacity: 0.38; pointer-events: none; }
        .check {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          opacity: 0;
        }
        .option.selected .check { opacity: 1; }
        .helper {
          display: block;
          font-size: 12px;
          line-height: 16px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          padding: 4px 16px 0;
        }
      </style>
      <div class="field ${disabled ? "is-disabled" : ""}">
        <div class="select-wrap ${this._open ? "open" : ""}">
          <button
            class="trigger"
            type="button"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded="${this._open}"
            aria-label="${this._escapeHtml(label || placeholder)}"
            ${disabled ? "disabled" : ""}
          >
            <span class="texts">
              ${label ? `<span class="label">${this._escapeHtml(label)}</span>` : ""}
              <span class="value-text ${current ? "" : "placeholder"}">
                ${this._escapeHtml(current ? current.label : placeholder)}
              </span>
            </span>
            <svg class="chevron" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div class="menu" role="listbox">
            ${this._options
              .map((opt) => {
                const isSelected = opt.value === this.value;
                return `
                  <button
                    class="option ${isSelected ? "selected" : ""}"
                    type="button"
                    role="option"
                    aria-selected="${isSelected}"
                    data-value="${this._escapeHtml(opt.value)}"
                    ${opt.disabled ? "disabled" : ""}
                  >
                    <span>${this._escapeHtml(opt.label)}</span>
                    <svg class="check" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
        ${helper ? `<span class="helper">${this._escapeHtml(helper)}</span>` : ""}
      </div>
    `;

    this.shadowRoot.querySelector(".trigger")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._setOpen(!this._open);
    });

    this.shadowRoot.querySelectorAll(".option").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._selectValue(btn.dataset.value || "");
      });
    });
  }
}

defineElement("md-select", MdSelect);

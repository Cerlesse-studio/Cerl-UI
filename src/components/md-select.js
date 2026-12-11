/**
 * <md-select label="选择主题" value="mono" placeholder="请选择">
 *   <option value="mono">Monochrome 黑白</option>
 *   <option value="amber">Amber Gold 琥珀黄</option>
 * </md-select>
 *
 * cerlui standardized dropdown select:
 * - 8px tonal trigger distinct from base surface, rotating spring chevron
 * - 12px floating menu panel with 4px padding -> 8px concentric options
 * - High-contrast secondary-container selected state with checkmark
 * - Full keyboard navigation (ArrowUp / ArrowDown / Enter / Escape)
 */
import { upgradeProperty } from "../utils/dom.js";

export class MdSelect extends HTMLElement {
  static get observedAttributes() {
    return ["label", "value", "placeholder", "disabled", "helper"];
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
  }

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
    this._readOptions();
    this.render();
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
        }
        .select-wrap {
          position: relative;
          width: 100%;
        }
        .trigger {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: var(--md-sys-stroke-width, 1px) solid transparent;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.92rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          text-align: left;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .trigger:hover:not([disabled]) {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) 6%, var(--md-sys-color-surface-container-highest, #e6e0e9));
        }
        .trigger:focus-visible,
        .select-wrap.open .trigger {
          outline: none;
          border-color: color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 75%, transparent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 14%, transparent);
        }
        .trigger[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        .value-text {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .placeholder {
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-weight: 400;
        }
        .chevron {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          transition: transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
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
          padding: 4px;
          border-radius: 12px;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
          box-shadow: var(--md-sys-elevation-3);
          display: flex;
          flex-direction: column;
          gap: 2px;
          max-height: 240px;
          overflow-y: auto;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-6px) scale(0.97);
          transform-origin: top center;
          pointer-events: none;
          transition:
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            visibility 0s linear 150ms;
        }
        .select-wrap.open .menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
          pointer-events: auto;
          transition:
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            visibility 0s linear 0s;
        }
        .option {
          width: 100%;
          min-height: 36px;
          padding: 6px 12px;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: none;
          background: transparent;
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.88rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          cursor: pointer;
          text-align: left;
          transition: background-color 140ms ease, color 140ms ease;
        }
        .option:hover,
        .option.focused {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) 8%, transparent);
        }
        .option.selected {
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          font-weight: 600;
        }
        .option[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        .check {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
          opacity: 0;
          transform: scale(0.5);
          transition: transform 220ms ease, opacity 140ms ease;
        }
        .option.selected .check {
          opacity: 1;
          transform: scale(1);
        }
        .helper {
          font-size: 0.76rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          padding-left: 2px;
        }
      </style>
      <div class="field">
        ${label ? `<span class="label">${this._escapeHtml(label)}</span>` : ""}
        <div class="select-wrap ${this._open ? "open" : ""}">
          <button
            class="trigger"
            type="button"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded="${this._open}"
            ${disabled ? "disabled" : ""}
          >
            <span class="value-text ${current ? "" : "placeholder"}">
              ${this._escapeHtml(current ? current.label : placeholder)}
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

if (!customElements.get("md-select")) {
  customElements.define("md-select", MdSelect);
}

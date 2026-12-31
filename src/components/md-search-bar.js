/**
 * <md-search-bar placeholder="搜索组件..." value="" shortcut="⌘K"></md-search-bar>
 * Material 3 search bar:
 * - 52px, full corner radius, surface-container-high, no border,
 *   no shadow at rest, elevation-1 on focus
 * - Leading search icon, 40px clear icon button, optional shortcut badge
 * - Emits clean custom `input`, `search` (Enter), and `clear` events
 */
import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
export class MdSearchBar extends CerlElement {
  static formAssociated = true;

  static get observedAttributes() {
    return ["placeholder", "value", "shortcut", "disabled", "name", "required"];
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
    this.setAttribute("value", next);
    const input = this.shadowRoot.querySelector("input");
    if (input && input.value !== next) input.value = next;
    this._syncClearBtn();
  }

  focus() {
    this.shadowRoot.querySelector("input")?.focus();
  }

  get name() { return this.getAttribute("name") || ""; }
  set name(val) { val ? this.setAttribute("name", val) : this.removeAttribute("name"); }
  get required() { return this.hasAttribute("required"); }
  set required(val) { val ? this.setAttribute("required", "") : this.removeAttribute("required"); }
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(val) { val ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }

  _syncForm() {
    this._setFormValue(this.value, this.value);
    if (this.required && !this.value) this._setValidity({ valueMissing: true }, "请输入搜索内容", this.shadowRoot.querySelector("input"));
    else this._clearValidity();
  }
  _formReset() { this.value = this._defaultValue ?? ""; }
  _formRestore(state) { if (typeof state === "string") this.value = state; }

  connectedCallback() {
    if (this._defaultValue === undefined) this._defaultValue = this.getAttribute("value") || "";
    this.render();
    this._syncForm();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "value") {
      const input = this.shadowRoot.querySelector("input");
      if (input && input.value !== newVal) input.value = newVal || "";
      this._syncClearBtn();
      this._syncForm();
      return;
    }
    this.render();
  }

  _syncClearBtn() {
    const wrap = this.shadowRoot.querySelector(".search-bar");
    const input = this.shadowRoot.querySelector("input");
    if (wrap && input) {
      wrap.classList.toggle("has-value", input.value.length > 0);
    }
  }

  render() {
    const placeholder = this.getAttribute("placeholder") || "搜索...";
    const value = this.getAttribute("value") || "";
    const shortcut = this.getAttribute("shortcut") || "";
    const disabled = this.hasAttribute("disabled");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }
        .search-bar {
          display: flex;
          align-items: center;
          gap: 4px;
          height: 52px;
          box-sizing: border-box;
          padding: 0 8px 0 16px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          border: none;
          transition: box-shadow var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .search-bar:focus-within {
          box-shadow: inset 0 0 0 2px var(--md-sys-color-primary, #6750a4);
        }
        .search-icon {
          color: var(--md-sys-color-on-surface, #1d1b20);
          display: inline-flex;
          flex-shrink: 0;
        }
        input {
          flex: 1;
          min-width: 0;
          height: 100%;
          padding: 0 8px;
          box-sizing: border-box;
          border: none;
          outline: none;
          background: transparent;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 16px;
          line-height: 24px;
          color: var(--md-sys-color-on-surface, #1d1b20);
          caret-color: var(--md-sys-color-primary, #6750a4);
        }
        input::placeholder {
          color: var(--md-sys-color-on-surface-variant, #49454f);
          opacity: 1;
        }
        input::-webkit-search-cancel-button { display: none; }
        .shortcut {
          display: inline-flex;
          align-items: center;
          height: 24px;
          padding: 0 8px;
          border-radius: var(--md-sys-shape-corner-extra-small, 10px);
          border: none;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-family: var(--md-sys-typescale-mono-font, monospace);
          font-size: 12px;
          line-height: 16px;
          user-select: none;
        }
        .search-bar.has-value .shortcut { display: none; }
        .clear-btn {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          border: none;
          background: transparent;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
          opacity: 0;
          pointer-events: none;
          transition:
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .search-bar.has-value .clear-btn {
          opacity: 1;
          pointer-events: auto;
        }
        .clear-btn:hover {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface-variant, #49454f) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .clear-btn:active {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface-variant, #49454f) calc(var(--md-sys-state-pressed-opacity, 0.12) * 100%), transparent);
        }
        .clear-btn:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .search-bar.disabled { opacity: 0.38; pointer-events: none; }
      </style>
      <div part="bar" class="search-bar ${value ? "has-value" : ""} ${disabled ? "disabled" : ""}" role="search">
        <span class="search-icon" aria-hidden="true">
          <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </span>
        <input type="search" placeholder="${escapeHtml(placeholder)}" value="${escapeHtml(value)}" ${disabled ? "disabled" : ""} aria-label="${escapeHtml(placeholder)}" />
        ${shortcut ? `<span class="shortcut">${escapeHtml(shortcut)}</span>` : ""}
        <button class="clear-btn" type="button" aria-label="清空搜索">
          <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    `;

    const input = this.shadowRoot.querySelector("input");
    const clearBtn = this.shadowRoot.querySelector(".clear-btn");

    input.addEventListener("input", (e) => {
      e.stopPropagation();
      this._syncClearBtn();
      this._syncForm();
      this.dispatchEvent(new CustomEvent("input", { detail: { value: input.value }, bubbles: true, composed: true }));
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        this.dispatchEvent(new CustomEvent("search", { detail: { value: input.value }, bubbles: true, composed: true }));
      } else if (e.key === "Escape" && input.value) {
        this.value = "";
        this.dispatchEvent(new CustomEvent("input", { detail: { value: "" }, bubbles: true, composed: true }));
        this.dispatchEvent(new CustomEvent("clear", { bubbles: true, composed: true }));
      }
    });

    clearBtn.addEventListener("click", () => {
      this.value = "";
      input.focus();
      this.dispatchEvent(new CustomEvent("input", { detail: { value: "" }, bubbles: true, composed: true }));
      this.dispatchEvent(new CustomEvent("clear", { bubbles: true, composed: true }));
    });
  }
}

defineElement("md-search-bar", MdSearchBar);

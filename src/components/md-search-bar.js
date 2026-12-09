/**
 * <md-search-bar placeholder="搜索组件..." value="" shortcut="⌘K"></md-search-bar>
 * Standardized cerlui Search Bar:
 * - Pure tonal surface (surface-container-highest), 12px outer radius (concentric 8px inner button)
 * - Leading search icon, spring-animated clear button, optional shortcut badge
 * - Emits clean custom `input`, `search` (Enter), and `clear` events
 */
export class MdSearchBar extends HTMLElement {
  static get observedAttributes() {
    return ["placeholder", "value", "shortcut", "disabled"];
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

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "value") {
      const input = this.shadowRoot.querySelector("input");
      if (input && input.value !== newVal) input.value = newVal || "";
      this._syncClearBtn();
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
          gap: 8px;
          height: 44px;
          padding: 4px 6px 4px 14px;
          border-radius: 12px;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: none;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            box-shadow var(--md-sys-motion-duration-default-effects, 220ms) ease;
        }
        .search-bar:focus-within {
          background-color: var(--md-sys-color-surface-container-lowest, #ffffff);
          box-shadow: var(--md-sys-elevation-2);
        }
        .search-icon {
          color: var(--md-sys-color-on-surface-variant, #49454f);
          display: inline-flex;
          flex-shrink: 0;
          transition: color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .search-bar:focus-within .search-icon {
          color: var(--md-sys-color-primary, #6750a4);
        }
        input {
          flex: 1;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.92rem;
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        input::placeholder {
          color: var(--md-sys-color-on-surface-variant, #49454f);
          opacity: 0.78;
        }
        input::-webkit-search-cancel-button { display: none; }
        .shortcut {
          display: inline-flex;
          align-items: center;
          height: 24px;
          padding: 0 7px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-family: var(--md-sys-typescale-mono-font, monospace);
          font-size: 0.72rem;
          font-weight: 600;
          user-select: none;
          transition: opacity 150ms ease;
        }
        .search-bar.has-value .shortcut { display: none; }
        .clear-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: none;
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
          opacity: 0;
          transform: scale(0.6);
          pointer-events: none;
          transition:
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .search-bar.has-value .clear-btn {
          opacity: 1;
          transform: scale(1);
          pointer-events: auto;
        }
        .clear-btn:active { transform: scale(0.88); }
        .search-bar.disabled { opacity: 0.45; pointer-events: none; }
      </style>
      <div class="search-bar ${value ? "has-value" : ""} ${disabled ? "disabled" : ""}" role="search">
        <span class="search-icon" aria-hidden="true">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </span>
        <input type="search" placeholder="${placeholder}" value="${value}" ${disabled ? "disabled" : ""} aria-label="${placeholder}" />
        ${shortcut ? `<span class="shortcut">${shortcut}</span>` : ""}
        <button class="clear-btn" type="button" aria-label="清空搜索">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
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

if (!customElements.get("md-search-bar")) {
  customElements.define("md-search-bar", MdSearchBar);
}

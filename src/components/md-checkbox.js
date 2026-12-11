/**
 * <md-checkbox checked indeterminate disabled>同意设计系统规范</md-checkbox>
 *
 * cerlui standardized checkbox:
 * - 4px micro-element corner radius (exact 4px-grid rule)
 * - Pure solid tonal unchecked box distinct from surface, primary checked box with spring checkmark pop
 * - Supports checked, indeterminate, disabled, and slotted label
 */
import { upgradeProperty } from "../utils/dom.js";

export class MdCheckbox extends HTMLElement {
  static get observedAttributes() {
    return ["checked", "indeterminate", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get checked() {
    return this.hasAttribute("checked");
  }

  set checked(val) {
    if (val) this.setAttribute("checked", "");
    else this.removeAttribute("checked");
  }

  get indeterminate() {
    return this.hasAttribute("indeterminate");
  }

  set indeterminate(val) {
    if (val) this.setAttribute("indeterminate", "");
    else this.removeAttribute("indeterminate");
  }

  connectedCallback() {
    upgradeProperty(this, "checked");
    upgradeProperty(this, "indeterminate");
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this._sync();
  }

  _sync() {
    const btn = this.shadowRoot.querySelector(".wrap");
    if (!btn) return;
    const isInd = this.indeterminate;
    const isChecked = this.checked;
    btn.classList.toggle("checked", isChecked && !isInd);
    btn.classList.toggle("indeterminate", isInd);
    btn.setAttribute("aria-checked", isInd ? "mixed" : String(isChecked));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; vertical-align: middle; }
        .wrap {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: none;
          border: none;
          padding: 4px 2px;
          margin: 0;
          cursor: pointer;
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.9rem;
          user-select: none;
          border-radius: 6px;
        }
        .wrap:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .wrap[disabled] {
          opacity: 0.38;
          pointer-events: none;
        }
        .box {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
          display: grid;
          place-items: center;
          color: var(--md-sys-color-on-primary, #ffffff);
          will-change: transform;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .wrap:hover .box {
          border-color: var(--md-sys-color-primary, #6750a4);
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 12%, transparent);
        }
        .wrap:active .box {
          transform: scale(0.88);
        }
        .wrap.checked .box,
        .wrap.indeterminate .box {
          background-color: var(--md-sys-color-primary, #6750a4);
          border-color: transparent;
        }
        .icon {
          width: 14px;
          height: 14px;
          opacity: 0;
          transform: scale(0.4);
          transition:
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .wrap.checked .icon-check,
        .wrap.indeterminate .icon-minus {
          opacity: 1;
          transform: scale(1);
        }
        .icon-minus {
          position: absolute;
        }
        .box {
          position: relative;
        }
      </style>
      <button class="wrap" type="button" role="checkbox" aria-checked="false">
        <span class="box" aria-hidden="true">
          <svg class="icon icon-check" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
          <svg class="icon icon-minus" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 12h12"/>
          </svg>
        </span>
        <slot></slot>
      </button>
    `;

    this._sync();
    this.shadowRoot.querySelector(".wrap").addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      if (this.indeterminate) {
        this.indeterminate = false;
        this.checked = true;
      } else {
        this.checked = !this.checked;
      }
      this.dispatchEvent(
        new CustomEvent("change", {
          detail: { checked: this.checked },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

if (!customElements.get("md-checkbox")) {
  customElements.define("md-checkbox", MdCheckbox);
}

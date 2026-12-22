/**
 * <md-switch checked disabled aria-label="...">
 * Material 3 switch: 52x32 track, 16px thumb (24px selected, 28px pressed),
 * 40px circular state layer on hover/focus/press.
 */
import { upgradeProperty } from "../utils/dom.js";

export class MdSwitch extends HTMLElement {
  static get observedAttributes() {
    return ["checked", "disabled"];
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

  connectedCallback() {
    upgradeProperty(this, "checked");
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.syncState();
  }

  syncState() {
    const btn = this.shadowRoot.querySelector(".track");
    if (!btn) return;
    btn.setAttribute("aria-checked", String(this.checked));
    btn.disabled = this.hasAttribute("disabled");
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; vertical-align: middle; }
        .track {
          position: relative;
          width: 52px;
          height: 32px;
          box-sizing: border-box;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: 2px solid var(--md-sys-color-outline, #79747e);
          cursor: pointer;
          padding: 0;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            border-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .track:hover:not([disabled]):not([aria-checked="true"]) {
          border-color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .track:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .track[disabled] { opacity: 0.38; pointer-events: none; }
        .thumb {
          position: absolute;
          top: 50%;
          left: 6px;
          width: 16px;
          height: 16px;
          transform: translateY(-50%);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-outline, #79747e);
          display: grid;
          place-items: center;
          transition:
            left 200ms cubic-bezier(0.2, 0, 0, 1),
            width 200ms cubic-bezier(0.2, 0, 0, 1),
            height 200ms cubic-bezier(0.2, 0, 0, 1),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        /* 40px circular state layer centered on the thumb. */
        .thumb::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 40px;
          height: 40px;
          transform: translate(-50%, -50%);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-on-surface, #1d1b20);
          opacity: 0;
          z-index: -1;
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .track[aria-checked="true"] .thumb::before {
          background-color: var(--md-sys-color-primary, #6750a4);
        }
        .track:hover:not([disabled]) .thumb::before { opacity: var(--md-sys-state-hover-opacity, 0.08); }
        .track:focus-visible .thumb::before,
        .track:active:not([disabled]) .thumb::before { opacity: var(--md-sys-state-pressed-opacity, 0.12); }
        .track:hover:not([disabled]):not([aria-checked="true"]) .thumb {
          background-color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .track:active:not([disabled]) .thumb {
          left: 0;
          width: 28px;
          height: 28px;
        }
        .thumb svg {
          width: 16px;
          height: 16px;
          opacity: 0;
          color: var(--md-sys-color-primary, #6750a4);
          transition: opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .track[aria-checked="true"] {
          background-color: var(--md-sys-color-primary, #6750a4);
          border-color: transparent;
        }
        .track[aria-checked="true"] .thumb {
          left: 22px;
          width: 24px;
          height: 24px;
          background-color: var(--md-sys-color-on-primary, #ffffff);
        }
        .track[aria-checked="true"]:active:not([disabled]) .thumb {
          left: 20px;
          width: 28px;
          height: 28px;
        }
        .track[aria-checked="true"] .thumb svg { opacity: 1; }
      </style>
      <button
        class="track"
        type="button"
        role="switch"
        aria-checked="${this.checked}"
        aria-label="${this.getAttribute("aria-label") || "开关"}"
        ${this.hasAttribute("disabled") ? "disabled" : ""}
      >
        <span class="thumb">
          <svg fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </span>
      </button>
    `;

    this.shadowRoot.querySelector(".track").addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      this.checked = !this.checked;
      this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: true, composed: true }));
    });
  }
}

if (!customElements.get("md-switch")) {
  customElements.define("md-switch", MdSwitch);
}

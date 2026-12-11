/**
 * <md-switch checked disabled aria-label="...">
 * M3 Expressive Switch: capsule track + thumb stretch-on-press + fast-spatial spring glide + checkmark pop.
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
          width: 48px;
          height: 28px;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background-color var(--md-sys-motion-duration-default-effects, 220ms) var(--md-sys-motion-spring-default-effects, ease);
        }
        .track:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .track[disabled] { opacity: 0.38; pointer-events: none; }
        .thumb {
          position: absolute;
          top: 50%;
          left: 4px;
          width: 20px;
          height: 20px;
          transform: translateY(-50%) scale(0.9);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-outline, #79747e);
          border: none;
          display: grid;
          place-items: center;
          will-change: transform, left, width;
          transition:
            left var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            width var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-spring-fast-effects, ease);
        }
        .track:hover .thumb {
          box-shadow: 0 0 0 5px color-mix(in srgb, var(--md-sys-color-primary, #6750a4) 14%, transparent);
        }
        .track:active .thumb {
          width: 24px;
        }
        .track[aria-checked="true"]:active .thumb {
          left: 20px;
        }
        .thumb svg {
          width: 12px;
          height: 12px;
          opacity: 0;
          transform: scale(0.4) rotate(-25deg);
          transition:
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .track[aria-checked="true"] {
          background-color: var(--md-sys-color-primary, #6750a4);
        }
        .track[aria-checked="true"] .thumb {
          left: 24px;
          transform: translateY(-50%) scale(1);
          background-color: var(--md-sys-color-on-primary, #ffffff);
        }
        .track[aria-checked="true"] .thumb svg {
          opacity: 1;
          transform: scale(1) rotate(0deg);
          color: var(--md-sys-color-primary, #6750a4);
        }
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

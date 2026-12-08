/**
 * <md-switch checked disabled aria-label="...">
 * Cerlesse rounded-rectangle switch (8px track + 5px rounded-square sliding thumb).
 */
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
          border-radius: 8px;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background-color 0.2s;
        }
        .track:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .track[disabled] { opacity: 0.38; pointer-events: none; }
        .thumb {
          position: absolute;
          top: 50%;
          left: 5px;
          width: 18px;
          height: 18px;
          transform: translateY(-50%);
          border-radius: 5px;
          background-color: var(--md-sys-color-outline, #79747e);
          border: none;
          display: grid;
          place-items: center;
          transition: left 0.2s cubic-bezier(0.2, 0, 0, 1), background-color 0.2s;
        }
        .thumb svg {
          width: 12px;
          height: 12px;
          opacity: 0;
          transition: opacity 0.15s;
        }
        .track[aria-checked="true"] {
          background-color: var(--md-sys-color-primary, #6750a4);
        }
        .track[aria-checked="true"] .thumb {
          left: 25px;
          background-color: var(--md-sys-color-on-primary, #ffffff);
        }
        .track[aria-checked="true"] .thumb svg {
          opacity: 1;
          color: var(--md-sys-color-primary, #0b57d0);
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

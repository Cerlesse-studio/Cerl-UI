/**
 * <md-tab value="tokens" active>Design Tokens</md-tab>
 * Cerlesse framed rounded-rectangle tab button with crisp active border.
 */
export class MdTab extends HTMLElement {
  static get observedAttributes() {
    return ["active"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get active() {
    return this.hasAttribute("active");
  }

  set active(val) {
    if (val) this.setAttribute("active", "");
    else this.removeAttribute("active");
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.sync();
  }

  sync() {
    const btn = this.shadowRoot.querySelector("button");
    if (!btn) return;
    btn.classList.toggle("active", this.active);
    btn.setAttribute("aria-selected", String(this.active));
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-flex; }
        button {
          position: relative;
          padding: 8px 14px;
          border-radius: 8px;
          border: none;
          background: transparent;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 0.86rem;
          font-weight: 500;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          white-space: nowrap;
          cursor: pointer;
          transition: color 0.18s, background-color 0.18s;
        }
        button:hover:not(.active) {
          color: var(--md-sys-color-on-surface, #1d1b20);
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) 6%, transparent);
        }
        button.active {
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          font-weight: 600;
        }
      </style>
      <button class="${this.active ? "active" : ""}" type="button" role="tab" aria-selected="${this.active}">
        <slot></slot>
      </button>
    `;

    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("md-tab-select", {
          detail: { value: this.getAttribute("value") || this.textContent.trim(), tab: this },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

/**
 * <md-tabs>
 */
export class MdTabs extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const borderless = this.hasAttribute("borderless");
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .tabs {
          display: flex;
          gap: 6px;
          padding-bottom: ${borderless ? "0" : "10px"};
          overflow-x: auto;
          border-bottom: ${borderless ? "none" : "1px solid var(--md-sys-stroke-subtle, rgba(196, 199, 197, 0.55))"};
        }
      </style>
      <div class="tabs" role="tablist">
        <slot></slot>
      </div>
    `;

    this.addEventListener("md-tab-select", (e) => {
      e.stopPropagation();
      this.querySelectorAll("md-tab").forEach((t) => {
        t.active = t === e.detail.tab;
      });
      this.dispatchEvent(new CustomEvent("change", { detail: { value: e.detail.value }, bubbles: true, composed: true }));
    });
  }
}

if (!customElements.get("md-tab")) {
  customElements.define("md-tab", MdTab);
}
if (!customElements.get("md-tabs")) {
  customElements.define("md-tabs", MdTabs);
}

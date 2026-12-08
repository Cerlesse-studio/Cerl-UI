/**
 * <md-dialog headline="标题">
 * Cerlesse framed 16px modal with 1.5px stroke and structured header/footer dividers.
 */
export class MdDialog extends HTMLElement {
  static get observedAttributes() {
    return ["open", "headline"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onKeyDown = (e) => {
      if (e.key === "Escape" && this.open) this.close();
    };
  }

  get open() {
    return this.hasAttribute("open");
  }

  set open(val) {
    if (val) this.setAttribute("open", "");
    else this.removeAttribute("open");
  }

  show() {
    this.open = true;
  }

  close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  connectedCallback() {
    this.render();
    window.addEventListener("keydown", this._onKeyDown);
  }

  disconnectedCallback() {
    window.removeEventListener("keydown", this._onKeyDown);
  }

  attributeChangedCallback() {
    if (this.isConnected) this.sync();
  }

  sync() {
    const scrim = this.shadowRoot.querySelector(".scrim");
    if (scrim) scrim.classList.toggle("open", this.open);
  }

  render() {
    const headline = this.getAttribute("headline") || "";
    this.shadowRoot.innerHTML = `
      <style>
        .scrim {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.42);
          backdrop-filter: blur(3px);
          display: none;
          place-items: center;
          z-index: 300;
          padding: 24px;
        }
        .scrim.open { display: grid; }
        .dialog {
          background-color: var(--md-sys-color-surface, #ffffff);
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-medium, rgba(116, 119, 117, 0.35));
          border-radius: var(--md-sys-shape-corner-large, 14px);
          max-width: 420px;
          width: 100%;
          overflow: hidden;
          box-shadow: var(--md-sys-elevation-3);
          animation: md-dialog-in 180ms cubic-bezier(0.2, 0, 0, 1);
        }
        @keyframes md-dialog-in {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 18px 22px 14px;
          border-bottom: 1px solid var(--md-sys-stroke-subtle, rgba(196, 199, 197, 0.55));
          background-color: var(--md-sys-color-surface-container-low, #f8fafd);
        }
        .icon { color: var(--md-sys-color-primary, #0b57d0); display: inline-flex; }
        .headline {
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 1.15rem;
          font-weight: 600;
          margin: 0;
          color: var(--md-sys-color-on-surface, #1f1f1f);
        }
        .content {
          padding: 18px 22px;
          font-size: 0.9rem;
          color: var(--md-sys-color-on-surface-variant, #444746);
          line-height: 1.6;
        }
        .actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          padding: 12px 22px 18px;
          border-top: 1px solid var(--md-sys-stroke-subtle, rgba(196, 199, 197, 0.55));
          background-color: var(--md-sys-color-surface-container-low, #f8fafd);
        }
      </style>
      <div class="scrim ${this.open ? "open" : ""}" role="dialog" aria-modal="true">
        <div class="dialog">
          <div class="header">
            <div class="icon"><slot name="icon"></slot></div>
            ${headline ? `<h3 class="headline">${headline}</h3>` : ""}
          </div>
          <div class="content"><slot name="content"><slot></slot></slot></div>
          <div class="actions"><slot name="actions"></slot></div>
        </div>
      </div>
    `;

    const scrim = this.shadowRoot.querySelector(".scrim");
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) this.close();
    });
  }
}

if (!customElements.get("md-dialog")) {
  customElements.define("md-dialog", MdDialog);
}

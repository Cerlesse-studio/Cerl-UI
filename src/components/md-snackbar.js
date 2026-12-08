/**
 * <md-snackbar></md-snackbar> & imperative showSnackbar(message, actionLabel)
 * Cerlesse framed 10px floating toast with 1.5px stroke and 4px left primary accent stripe.
 */
export class MdSnackbar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._timer = null;
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        .bar {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) translateY(96px);
          background-color: var(--md-sys-color-inverse-surface, #303030);
          color: var(--md-sys-color-inverse-on-surface, #f2f2f2);
          padding: 12px 16px 12px 18px;
          border-radius: var(--md-sys-shape-corner-medium, 10px);
          border: 1px solid color-mix(in srgb, var(--md-sys-color-inverse-on-surface, #f2f2f2) 12%, transparent);
          border-left: 3px solid color-mix(in srgb, var(--md-sys-color-inverse-primary, #a8c7fa) 80%, transparent);
          min-width: 300px;
          max-width: calc(100vw - 32px);
          box-shadow: var(--md-sys-elevation-3);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.875rem;
          z-index: 350;
          opacity: 0;
          pointer-events: none;
          transition: transform 240ms cubic-bezier(0.2, 0, 0, 1), opacity 200ms ease;
        }
        .bar.show {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
          pointer-events: auto;
        }
        .action {
          border: 1px solid color-mix(in srgb, var(--md-sys-color-inverse-primary, #a8c7fa) 28%, transparent);
          background: none;
          color: var(--md-sys-color-inverse-primary, #a8c7fa);
          font-weight: 600;
          font-size: 0.82rem;
          cursor: pointer;
          padding: 4px 10px;
          border-radius: 6px;
        }
        @media (max-width: 768px) {
          .bar { bottom: 88px; }
        }
      </style>
      <div class="bar" role="status" aria-live="polite">
        <span class="msg"></span>
        <button class="action" type="button">知道了</button>
      </div>
    `;

    this.shadowRoot.querySelector(".action").addEventListener("click", () => this.hide());
  }

  show(message, actionLabel = "知道了", duration = 3200) {
    const bar = this.shadowRoot.querySelector(".bar");
    const msgEl = this.shadowRoot.querySelector(".msg");
    const actionEl = this.shadowRoot.querySelector(".action");
    if (!bar || !msgEl) return;

    msgEl.textContent = message;
    if (actionEl) actionEl.textContent = actionLabel;
    bar.classList.add("show");

    clearTimeout(this._timer);
    if (duration > 0) {
      this._timer = setTimeout(() => this.hide(), duration);
    }
  }

  hide() {
    this.shadowRoot.querySelector(".bar")?.classList.remove("show");
  }
}

if (!customElements.get("md-snackbar")) {
  customElements.define("md-snackbar", MdSnackbar);
}

let singletonSnackbar = null;

export function showSnackbar(message, actionLabel = "知道了", duration = 3200) {
  if (!singletonSnackbar || !singletonSnackbar.isConnected) {
    singletonSnackbar = document.querySelector("md-snackbar") || document.createElement("md-snackbar");
    if (!singletonSnackbar.isConnected) document.body.appendChild(singletonSnackbar);
  }
  singletonSnackbar.show(message, actionLabel, duration);
}

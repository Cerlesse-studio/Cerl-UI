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
          transform: translateX(-50%) translateY(84px) scale(0.92);
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          color: var(--md-sys-color-inverse-on-surface, #f5eff7);
          padding: 12px 16px 12px 18px;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: 1px solid color-mix(in srgb, var(--md-sys-color-inverse-on-surface, #f5eff7) 12%, transparent);
          border-left: 3px solid color-mix(in srgb, var(--md-sys-color-inverse-primary, #d0bcff) 80%, transparent);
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
          will-change: transform, opacity;
          transition:
            transform var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            opacity var(--md-sys-motion-duration-default-effects, 220ms) var(--md-sys-motion-spring-default-effects, ease);
        }
        .bar.show {
          transform: translateX(-50%) translateY(0) scale(1);
          opacity: 1;
          pointer-events: auto;
        }
        .action {
          border: none;
          background: color-mix(in srgb, var(--md-sys-color-inverse-primary, #d0bcff) 16%, transparent);
          color: var(--md-sys-color-inverse-primary, #d0bcff);
          font-weight: 600;
          font-size: 0.82rem;
          cursor: pointer;
          padding: 5px 12px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, ease);
        }
        .action:hover {
          background: color-mix(in srgb, var(--md-sys-color-inverse-primary, #d0bcff) 26%, transparent);
        }
        .action:active {
          transform: scale(0.95);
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

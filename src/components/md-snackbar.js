/**
 * <md-snackbar></md-snackbar> & imperative showSnackbar(message, actionLabel)
 * Launcher-style snackbar: inverse-surface bar, medium (20px) corners,
 * soft elevation-3, 52px single-line height, inverse-primary text action.
 */
import { CerlElement, defineElement } from "../utils/dom.js";
export class MdSnackbar extends CerlElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._timer = null;
  }

  connectedCallback() {
    if (this.shadowRoot.querySelector(".bar")) return; // reconnect: keep state
    this.shadowRoot.innerHTML = `
      <style>
        .bar {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) translateY(16px);
          background-color: var(--md-sys-color-inverse-surface, #322f35);
          color: var(--md-sys-color-inverse-on-surface, #f5eff7);
          box-sizing: border-box;
          min-height: 52px;
          padding: 6px 8px 6px 20px;
          border-radius: var(--md-sys-shape-corner-medium, 20px);
          border: none;
          min-width: 288px;
          max-width: min(568px, calc(100vw - 32px));
          box-shadow: var(--md-sys-elevation-3);
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 14px;
          line-height: 20px;
          letter-spacing: 0.25px;
          z-index: 350;
          opacity: 0;
          pointer-events: none;
          transition:
            transform 250ms cubic-bezier(0.2, 0, 0, 1),
            opacity 200ms ease;
        }
        .bar.show {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
          pointer-events: auto;
        }
        .msg {
          flex: 1;
          padding: 8px 0;
        }
        .action {
          flex: none;
          border: none;
          background: none;
          color: var(--md-sys-color-inverse-primary, #d0bcff);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: 0.1px;
          cursor: pointer;
          height: 40px;
          padding: 0 14px;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          transition: background-color 0.15s ease;
        }
        .action:hover {
          background-color: color-mix(in srgb, var(--md-sys-color-inverse-primary, #d0bcff) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .action:focus-visible {
          outline: 2px solid var(--md-sys-color-inverse-primary, #d0bcff);
          outline-offset: 2px;
        }
        @media (max-width: 768px) {
          .bar { bottom: 88px; }
        }

        /* Non-linear press: quick squash in, springy overshoot release */
        .action {
          transition:
            transform var(--md-sys-motion-press-release-duration, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        .action:active:not(:disabled) {
          transform: scale(0.94);
          transition:
            transform var(--md-sys-motion-press-in-duration, 120ms) var(--md-sys-motion-press-in-easing, cubic-bezier(0.34, 1.3, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        @media (prefers-reduced-motion: reduce) {
          .action, .action:active { transition: none; transform: none; }
        }
      </style>
      <div class="bar" part="bar" role="status" aria-live="polite">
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

defineElement("md-snackbar", MdSnackbar);

let singletonSnackbar = null;

export function showSnackbar(message, actionLabel = "知道了", duration = 3200) {
  if (typeof document === "undefined") return; // SSR: nothing to show yet
  if (!singletonSnackbar || !singletonSnackbar.isConnected) {
    singletonSnackbar = document.querySelector("md-snackbar") || document.createElement("md-snackbar");
    if (!singletonSnackbar.isConnected) document.body.appendChild(singletonSnackbar);
  }
  singletonSnackbar.show(message, actionLabel, duration);
}

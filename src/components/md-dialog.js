/**
 * <md-dialog headline="标题">
 * M3 Expressive two-phase spring enter & exit modal (20px large container).
 */
import { upgradeProperty } from "../utils/dom.js";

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
    upgradeProperty(this, "open");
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
          backdrop-filter: blur(4px);
          display: grid;
          place-items: center;
          z-index: 300;
          padding: 24px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition:
            opacity var(--md-sys-motion-duration-default-effects, 220ms) var(--md-sys-motion-spring-default-effects, ease),
            visibility 0s linear 220ms;
        }
        .scrim.open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transition:
            opacity var(--md-sys-motion-duration-default-effects, 220ms) var(--md-sys-motion-spring-default-effects, ease),
            visibility 0s linear 0s;
        }
        .dialog {
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          border: var(--md-sys-stroke-width, 1px) solid var(--md-sys-stroke-medium, rgba(121, 116, 126, 0.35));
          border-radius: var(--md-sys-shape-corner-extra-large, 20px);
          max-width: 420px;
          width: 100%;
          overflow: hidden;
          box-shadow: var(--md-sys-elevation-3);
          transform: translateY(20px) scale(0.92);
          opacity: 0;
          will-change: transform, opacity;
          transition:
            transform var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            opacity var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .scrim.open .dialog {
          transform: translateY(0) scale(1);
          opacity: 1;
        }
        .header {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 18px 22px 14px;
          border-bottom: 1px solid var(--md-sys-stroke-subtle, rgba(202, 196, 208, 0.55));
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
        }
        .header::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
          opacity: 0.09;
          -webkit-mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
          mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
          -webkit-mask-size: 160px 106px;
          mask-size: 160px 106px;
          pointer-events: none;
          transition: background-color 0.25s ease;
        }
        .icon, .headline { position: relative; z-index: 1; }
        .icon { color: var(--md-sys-color-primary, #6750a4); display: inline-flex; }
        .headline {
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 1.15rem;
          font-weight: 600;
          margin: 0;
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .content {
          padding: 18px 22px;
          font-size: 0.9rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          line-height: 1.6;
        }
        .actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          padding: 12px 22px 18px;
          border-top: 1px solid var(--md-sys-stroke-subtle, rgba(202, 196, 208, 0.55));
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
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

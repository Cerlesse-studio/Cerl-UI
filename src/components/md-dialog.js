/**
 * <md-dialog headline="标题" textured>
 * Launcher-style dialog: extra-large (32px) corners on
 * surface-container-high, soft elevation-3, 48% scrim, 28px padding.
 * No texture unless `textured` is set.
 */
import { upgradeProperty, CerlElement, defineElement, escapeHtml } from "../utils/dom.js";

export class MdDialog extends CerlElement {
  static get observedAttributes() {
    return ["open", "headline", "textured"];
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

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "headline") {
      this.render();
      return;
    }
    this.sync();
  }

  sync() {
    const scrim = this.shadowRoot.querySelector(".scrim");
    if (scrim) scrim.classList.toggle("open", this.open);
    const dialog = this.shadowRoot.querySelector(".dialog");
    if (dialog) dialog.classList.toggle("textured", this.hasAttribute("textured"));
    const headline = this.shadowRoot.querySelector(".headline");
    if (headline) headline.textContent = this.getAttribute("headline") || "";
  }

  render() {
    const headline = this.getAttribute("headline") || "";
    this.shadowRoot.innerHTML = `
      <style>
        .scrim {
          position: fixed;
          inset: 0;
          background-color: var(--md-sys-color-scrim, rgba(0, 0, 0, 0.48));
          display: grid;
          place-items: center;
          z-index: 300;
          padding: 24px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition:
            opacity 200ms ease,
            visibility 0s linear 200ms;
        }
        .scrim.open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transition:
            opacity 200ms ease,
            visibility 0s linear 0s;
        }
        .dialog {
          position: relative;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          color: var(--md-sys-color-on-surface, #1d1b20);
          border-radius: var(--md-sys-shape-corner-extra-large, 32px);
          max-width: 560px;
          width: 100%;
          box-sizing: border-box;
          padding: 28px;
          overflow: hidden;
          box-shadow: var(--md-sys-elevation-3);
          transform: translateY(8px);
          opacity: 0;
          transition:
            transform 250ms cubic-bezier(0.2, 0, 0, 1),
            opacity 200ms ease;
        }
        .scrim.open .dialog {
          transform: translateY(0);
          opacity: 1;
        }
        .dialog.textured::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
          opacity: var(--md-sys-pattern-opacity, 0.10);
          -webkit-mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
          mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
          -webkit-mask-size: 160px 106px;
          mask-size: 160px 106px;
          pointer-events: none;
        }
        .header, .content, .actions { position: relative; z-index: 1; }
        .header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .header.empty { display: none; }
        .icon { color: var(--md-sys-color-secondary, #625b71); display: inline-flex; }
        .icon:empty { display: none; }
        .headline {
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 24px;
          line-height: 32px;
          font-weight: 650;
          letter-spacing: -0.01em;
          margin: 0;
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .content {
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 14px;
          line-height: 20px;
          letter-spacing: 0.25px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .actions {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
        }
        .actions.empty { display: none; }
        /* Plain slotted <button>s get the M3 text-button treatment;
           component buttons (e.g. <md-button variant="text">) style themselves. */
        .actions ::slotted(button) {
          border: none;
          background: none;
          color: var(--md-sys-color-primary, #6750a4);
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: 0.1px;
          height: 44px;
          padding: 0 16px;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          cursor: pointer;
          transition: background-color 0.15s ease;
        }
        .actions ::slotted(button):hover {
          background-color: color-mix(in srgb, var(--md-sys-color-primary, #6750a4) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .actions ::slotted(button):focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }

        /* Non-linear press: quick squash in, springy overshoot release */
        .actions ::slotted(button) {
          transition:
            transform var(--md-sys-motion-press-release-duration, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        .actions ::slotted(button):active:not(:disabled) {
          transform: scale(0.94);
          transition:
            transform var(--md-sys-motion-press-in-duration, 120ms) var(--md-sys-motion-press-in-easing, cubic-bezier(0.34, 1.3, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        @media (prefers-reduced-motion: reduce) {
          .actions ::slotted(button), .actions ::slotted(button):active { transition: none; transform: none; }
        }
      </style>
      <div class="scrim ${this.open ? "open" : ""}" role="dialog" aria-modal="true">
        <div part="dialog" class="dialog ${this.hasAttribute("textured") ? "textured" : ""}">
          <div class="header">
            <div class="icon"><slot name="icon"></slot></div>
            ${headline ? `<h3 class="headline">${escapeHtml(headline)}</h3>` : ""}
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

    // Hide the header/actions rows when nothing is slotted into them,
    // so the 24px padding stays exact.
    const syncSlotRow = (slotName, rowSelector, alwaysShow) => {
      const slot = this.shadowRoot.querySelector(`slot[name="${slotName}"]`);
      const row = this.shadowRoot.querySelector(rowSelector);
      if (!slot || !row) return;
      const update = () => {
        row.classList.toggle("empty", !alwaysShow && slot.assignedNodes().length === 0);
      };
      slot.addEventListener("slotchange", update);
      update();
    };
    syncSlotRow("icon", ".header", Boolean(headline));
    syncSlotRow("actions", ".actions", false);
  }
}

defineElement("md-dialog", MdDialog);

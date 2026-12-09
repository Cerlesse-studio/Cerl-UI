/**
 * <md-drawer placement="right|left" headline="侧边面板" open>
 *   <div>面板内容</div>
 *   <div slot="footer">底部操作</div>
 * </md-drawer>
 * Standardized cerlui Side Slide Drawer:
 * - Pure tonal surface (surface-container-low), 20px inner-edge large container corners
 * - Textured header strip syncing with global theme color & pattern
 * - Smooth M3 Expressive spring slide-in/out + scrim fade + Escape dismissal
 */
export class MdDrawer extends HTMLElement {
  static get observedAttributes() {
    return ["open", "placement", "headline"];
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
    this.dispatchEvent(new CustomEvent("open", { bubbles: true, composed: true }));
  }

  close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  toggle() {
    if (this.open) this.close();
    else this.show();
  }

  connectedCallback() {
    this.render();
    window.addEventListener("keydown", this._onKeyDown);
  }

  disconnectedCallback() {
    window.removeEventListener("keydown", this._onKeyDown);
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "open") {
      this._syncOpen();
      return;
    }
    this.render();
  }

  _syncOpen() {
    const scrim = this.shadowRoot.querySelector(".scrim");
    if (scrim) scrim.classList.toggle("open", this.open);
  }

  render() {
    const placement = this.getAttribute("placement") === "left" ? "left" : "right";
    const headline = this.getAttribute("headline") || "侧边面板";
    const isLeft = placement === "left";

    this.shadowRoot.innerHTML = `
      <style>
        .scrim {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.38);
          backdrop-filter: blur(3px);
          z-index: 320;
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
        .drawer {
          position: fixed;
          top: 0;
          bottom: 0;
          ${isLeft ? "left: 0;" : "right: 0;"}
          width: min(360px, 88vw);
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
          color: var(--md-sys-color-on-surface, #1d1b20);
          border-radius: ${isLeft ? "0 20px 20px 0" : "20px 0 0 20px"};
          box-shadow: var(--md-sys-elevation-3);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transform: translateX(${isLeft ? "-104%" : "104%"});
          will-change: transform;
          transition: transform var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .scrim.open .drawer {
          transform: translateX(0);
        }
        .header {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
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
        }
        .title {
          position: relative;
          z-index: 1;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 1.08rem;
          font-weight: 600;
          margin: 0;
        }
        .close-btn {
          position: relative;
          z-index: 1;
          width: 34px;
          height: 34px;
          border-radius: var(--md-sys-shape-corner-medium, 8px);
          border: none;
          background-color: var(--md-sys-color-secondary-container, #e8def8);
          color: var(--md-sys-color-on-secondary-container, #1d192b);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
          transition: transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .close-btn:hover { transform: scale(1.06); }
        .close-btn:active { transform: scale(0.92); }
        .body {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.92rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .footer {
          padding: 14px 20px;
          background-color: var(--md-sys-color-surface-container, #f3edf7);
          display: flex;
          justify-content: flex-end;
          gap: 8px;
        }
        .footer:empty { display: none; }
      </style>
      <div class="scrim ${this.open ? "open" : ""}" role="dialog" aria-modal="true" aria-label="${headline}">
        <aside class="drawer">
          <div class="header">
            <h3 class="title">${headline}</h3>
            <button class="close-btn" type="button" aria-label="关闭侧边抽屉">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `;

    const scrim = this.shadowRoot.querySelector(".scrim");
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) this.close();
    });
    this.shadowRoot.querySelector(".close-btn").addEventListener("click", () => this.close());
  }
}

if (!customElements.get("md-drawer")) {
  customElements.define("md-drawer", MdDrawer);
}

/**
 * <md-drawer placement="left|right" headline="导航" variant="modal|standard" textured open>
 *   <div>面板内容</div>
 *   <div slot="footer">底部操作</div>
 * </md-drawer>
 * Material 3 navigation drawer:
 * - 360px surface-container-low sheet, large (24px) corners on the inner edge only
 * - modal (default): 48% scrim + soft elevation; standard: no scrim tint, no shadow
 * - No texture unless `textured` is set
 * - Slotted nav items (<a>, .nav-item, [data-nav-item]): 56px, 14px corners
 *   (library-wide rounded rectangle, matching md-button),
 *   whole-block surface-container-high when selected ([aria-current], .selected or .active)
 */
import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
export class MdDrawer extends CerlElement {
  static get observedAttributes() {
    return ["open", "placement", "headline", "variant", "textured"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._opener = null;
    this._onKeyDown = (e) => {
      if (!this.open) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        this.close();
      } else if (e.key === "Tab" && this._isModal()) {
        this._trapTab(e);
      }
    };
  }

  get open() {
    return this.hasAttribute("open");
  }

  set open(val) {
    if (val) this.setAttribute("open", "");
    else this.removeAttribute("open");
  }

  _isModal() {
    return this.getAttribute("variant") !== "standard";
  }

  show() {
    if (this.open) return;
    this._opener = document.activeElement;
    this.open = true;
    this.dispatchEvent(new CustomEvent("open", { bubbles: true, composed: true }));
  }

  close() {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  toggle() {
    if (this.open) this.close();
    else this.show();
  }

  connectedCallback() {
    this.render();
    window.addEventListener("keydown", this._onKeyDown, true);
    if (this.open) this._syncOpen(true);
  }

  disconnectedCallback() {
    window.removeEventListener("keydown", this._onKeyDown, true);
    this._unlockScroll();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.isConnected || oldVal === newVal) return;
    if (name === "open") {
      this._syncOpen();
      return;
    }
    this.render();
    if (this.open) this._syncOpen(true);
  }

  _lockScroll() {
    if (this._scrollLocked) return;
    this._prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    this._scrollLocked = true;
  }

  _unlockScroll() {
    if (!this._scrollLocked) return;
    document.documentElement.style.overflow = this._prevOverflow || "";
    this._scrollLocked = false;
  }

  _focusables() {
    const inShadow = [...this.shadowRoot.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
      .filter((el) => !el.disabled && el.offsetParent !== null);
    const slotted = [...this.querySelectorAll("a[href], button, input, select, textarea, [tabindex]:not([tabindex='-1']), md-button, md-switch, md-checkbox, md-text-field, md-select")]
      .filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
    return [...inShadow, ...slotted];
  }

  _trapTab(e) {
    const items = this._focusables();
    if (!items.length) return;
    const active = this.shadowRoot.activeElement || document.activeElement;
    const idx = items.indexOf(active);
    if (e.shiftKey && idx <= 0) {
      e.preventDefault();
      items[items.length - 1].focus();
    } else if (!e.shiftKey && idx === items.length - 1) {
      e.preventDefault();
      items[0].focus();
    }
  }

  _syncOpen(initial = false) {
    const scrim = this.shadowRoot.querySelector(".scrim");
    if (!scrim) return;
    scrim.classList.toggle("open", this.open);
    scrim.setAttribute("aria-hidden", String(!this.open));
    if (this.open) {
      if (this._isModal()) {
        this._lockScroll();
        if (!initial) {
          const target = this.querySelector("[data-nav-item], .nav-item, a[href]")
            || this.shadowRoot.querySelector(".close-btn");
          requestAnimationFrame(() => target?.focus());
        }
      }
    } else {
      this._unlockScroll();
      if (!initial && this._opener?.isConnected) {
        // Opener may be a component host (e.g. md-button) that is not
        // itself focusable; focus its inner button instead.
        const inner = this._opener.shadowRoot?.querySelector("button, [href], input, [tabindex]:not([tabindex='-1'])");
        (inner || this._opener).focus?.();
      }
      this._opener = null;
    }
  }

  render() {
    const placement = this.getAttribute("placement") === "right" ? "right" : "left";
    const headline = this.getAttribute("headline") || "导航";
    const isLeft = placement === "left";
    const isStandard = !this._isModal();
    const textured = this.hasAttribute("textured");
    const corner = "var(--md-sys-shape-corner-large, 24px)";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: contents; }
        .scrim {
          position: fixed;
          inset: 0;
          background-color: ${isStandard ? "transparent" : "var(--md-sys-color-scrim, rgba(0, 0, 0, 0.48))"};
          z-index: 320;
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
          /* Standard drawer must not block the page behind it. */
          pointer-events: ${isStandard ? "none" : "auto"};
          transition:
            opacity 200ms ease,
            visibility 0s linear 0s;
        }
        .drawer {
          position: fixed;
          top: 0;
          bottom: 0;
          ${isLeft ? "left: 0;" : "right: 0;"}
          width: min(360px, 88vw);
          box-sizing: border-box;
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
          color: var(--md-sys-color-on-surface, #1d1b20);
          border-radius: ${isLeft ? `0 ${corner} ${corner} 0` : `${corner} 0 0 ${corner}`};
          box-shadow: ${isStandard ? "none" : "var(--md-sys-elevation-1)"};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          pointer-events: auto;
          transform: translateX(${isLeft ? "-104%" : "104%"});
          transition: transform 300ms cubic-bezier(0.2, 0, 0, 1);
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
          min-height: 64px;
          box-sizing: border-box;
          padding: 16px 16px 8px 28px;
        }
        .drawer.textured .header::before {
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
        .title {
          position: relative;
          z-index: 1;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: var(--md-sys-typescale-title-small-size, 14px);
          line-height: var(--md-sys-typescale-title-small-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          margin: 0;
        }
        .close-btn {
          position: relative;
          z-index: 1;
          width: 40px;
          height: 40px;
          flex: none;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          border: none;
          background: none;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
          transition: background-color 0.15s ease;
        }
        .close-btn:hover {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .close-btn:active {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-pressed-opacity, 0.12) * 100%), transparent);
        }
        .close-btn:focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: 2px;
        }
        .body {
          flex: 1;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 0 12px 16px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 14px;
          line-height: 20px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        /* M3 navigation drawer items slotted directly into the drawer. */
        .body ::slotted(a),
        .body ::slotted(.nav-item),
        .body ::slotted([data-nav-item]) {
          display: flex;
          align-items: center;
          gap: 12px;
          height: 56px;
          box-sizing: border-box;
          padding: 0 16px;
          border-radius: var(--md-sys-shape-corner-small, 14px);
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-size: var(--md-sys-typescale-label-large-size, 14px);
          line-height: var(--md-sys-typescale-label-large-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          text-decoration: none;
          cursor: pointer;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          transition: background-color 0.15s ease;
        }
        .body ::slotted(a):hover,
        .body ::slotted(.nav-item):hover,
        .body ::slotted([data-nav-item]):hover {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
        }
        .body ::slotted(a):active,
        .body ::slotted(.nav-item):active,
        .body ::slotted([data-nav-item]):active {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-pressed-opacity, 0.12) * 100%), transparent);
        }
        .body ::slotted([aria-current]),
        .body ::slotted(.selected),
        .body ::slotted(.active) {
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          color: var(--md-sys-color-on-surface, #1d1b20);
          font-weight: 600;
        }
        .body ::slotted([aria-current]):hover,
        .body ::slotted(.selected):hover,
        .body ::slotted(.active):hover {
          background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), var(--md-sys-color-surface-container-high, #ece6f0));
        }
        .body ::slotted([aria-disabled="true"]) {
          opacity: var(--md-sys-state-disabled-opacity, 0.38);
          pointer-events: none;
        }
        .body ::slotted(a):focus-visible,
        .body ::slotted(.nav-item):focus-visible,
        .body ::slotted([data-nav-item]):focus-visible {
          outline: 2px solid var(--md-sys-color-primary, #6750a4);
          outline-offset: -2px;
        }
        /* Section headline + divider, per M3 drawer anatomy. */
        .body ::slotted(.nav-section),
        .body ::slotted(.drawer-section) {
          padding: 18px 16px 10px;
          font-size: var(--md-sys-typescale-title-small-size, 14px);
          line-height: var(--md-sys-typescale-title-small-line, 20px);
          font-weight: 500;
          letter-spacing: 0.1px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .body ::slotted(hr) {
          border: none;
          border-top: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
          margin: 8px 16px;
        }
        .footer {
          flex: none;
          padding: 16px;
          border-top: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
          display: flex;
          justify-content: flex-end;
          gap: 8px;
        }
        .footer.empty { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .scrim, .drawer { transition: none; }
        }

        /* Non-linear press: quick squash in, springy overshoot release */
        .close-btn {
          transition:
            transform var(--md-sys-motion-press-release-duration, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
            color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        .close-btn:active:not(:disabled) {
          transform: scale(0.9);
          transition:
            transform var(--md-sys-motion-press-in-duration, 120ms) var(--md-sys-motion-press-in-easing, cubic-bezier(0.34, 1.3, 0.64, 1)),
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
        @media (prefers-reduced-motion: reduce) {
          .close-btn, .close-btn:active { transition: none; transform: none; }
        }
      </style>
      <div class="scrim ${this.open ? "open" : ""}" ${isStandard ? "" : 'role="dialog" aria-modal="true"'} aria-label="${escapeHtml(headline)}" aria-hidden="${!this.open}">
        <aside part="drawer" class="drawer ${textured ? "textured" : ""}">
          <div class="header">
            <h3 class="title">${escapeHtml(headline)}</h3>
            <button class="close-btn" type="button" aria-label="关闭导航抽屉">
              <svg width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <nav class="body" aria-label="${escapeHtml(headline)}"><slot></slot></nav>
          <div class="footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `;

    const scrim = this.shadowRoot.querySelector(".scrim");
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim && this._isModal()) this.close();
    });
    this.shadowRoot.querySelector(".close-btn").addEventListener("click", () => this.close());

    const footerSlot = this.shadowRoot.querySelector('slot[name="footer"]');
    const footer = this.shadowRoot.querySelector(".footer");
    const syncFooter = () => footer.classList.toggle("empty", footerSlot.assignedNodes().length === 0);
    footerSlot.addEventListener("slotchange", syncFooter);
    syncFooter();
  }
}

defineElement("md-drawer", MdDrawer);

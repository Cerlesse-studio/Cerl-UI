/**
 * <md-scrollbar height="320" label="滚动区域">
 *   ...长内容...
 * </md-scrollbar>
 * 定制滚动条：细轨道 + 渐变圆形徽章滑块（可拖拽、点轨道跳转、上下箭头），
 * 徽章内显示滚动百分比，也可用 slot="icon" 放自定义图标。
 * 事件：scroll（detail.progress 0~1）
 */
import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
export class MdScrollbar extends CerlElement {
  static observedAttributes = ["height", "label"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { if (!this.shadowRoot.querySelector(".viewport")) this._render(); else this._syncAttrs(); }
  attributeChangedCallback() { if (this.shadowRoot.querySelector(".viewport")) this._syncAttrs(); }
  _syncAttrs() {
    // Update in place so scroll position survives attribute changes.
    const viewport = this.shadowRoot.querySelector(".viewport");
    if (!viewport) return;
    const height = this.getAttribute("height") || "320";
    viewport.style.height = /^\d+(\.\d+)?$/.test(height) ? `${height}px`
      : /^\d+(\.\d+)?(px|%|rem|em|vh|vw)$/.test(height) ? height : "320px";
    viewport.setAttribute("aria-label", this.getAttribute("label") || "滚动区域");
  }
  get progress() {
    const v = this.shadowRoot.querySelector(".viewport");
    if (!v) return 0;
    const max = v.scrollHeight - v.clientHeight;
    return max > 0 ? v.scrollTop / max : 0;
  }
  scrollToProgress(p) {
    const v = this.shadowRoot.querySelector(".viewport");
    if (v) v.scrollTop = p * (v.scrollHeight - v.clientHeight);
  }
  _render() {
    const rawHeight = this.getAttribute("height") || "320";
    const height = /^\d+(\.\d+)?(px|%|rem|em|vh|vw)?$/.test(rawHeight) ? rawHeight : "320";
    this.shadowRoot.innerHTML = `<style>
      :host { display: block; position: relative; }
      .viewport {
        height: ${/^\d+$/.test(height) ? height + "px" : height};
        overflow-y: auto; overscroll-behavior: contain;
        padding-right: 34px; box-sizing: border-box;
        scrollbar-width: none;
      }
      .viewport::-webkit-scrollbar { width: 0; height: 0; }
      .rail {
        position: absolute; top: 0; right: 2px; bottom: 0; width: 30px;
        display: flex; flex-direction: column; align-items: center;
      }
      .arrow {
        flex: none; width: 30px; height: 22px; display: grid; place-items: center;
        border: none; background: none; cursor: pointer; padding: 0;
        color: var(--md-sys-color-on-surface-variant, #49454f);
        border-radius: var(--md-sys-shape-corner-small, 14px);
      }
      .arrow:hover { background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent); }
      .arrow:active { transform: scale(0.88); }
      .track {
        position: relative; flex: 1; width: 30px; cursor: pointer;
        background:
          linear-gradient(var(--md-sys-color-outline-variant, #cac4d0), var(--md-sys-color-outline-variant, #cac4d0)) left 7px top 0 / 3px 100% no-repeat,
          linear-gradient(var(--md-sys-color-outline-variant, #cac4d0), var(--md-sys-color-outline-variant, #cac4d0)) center top 0 / 3px 100% no-repeat,
          linear-gradient(var(--md-sys-color-outline-variant, #cac4d0), var(--md-sys-color-outline-variant, #cac4d0)) right 7px top 0 / 3px 100% no-repeat;
        border-radius: 9999px;
      }
      .thumb {
        position: absolute; left: 50%; top: 0; width: 30px; height: 30px;
        transform: translate(-50%, 0);
        border-radius: 50%; display: grid; place-items: center;
        background: var(--cerl-gradient, var(--md-sys-color-primary, #6750a4));
        color: #fff; font-size: 10px; font-weight: 700; line-height: 1;
        box-shadow: var(--md-sys-elevation-1, 0 1px 3px rgba(0,0,0,.25));
        cursor: grab; user-select: none; touch-action: none;
        transition: transform 340ms var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34,1.56,0.64,1));
      }
      .thumb:hover { transform: translate(-50%, 0) scale(1.12); }
      .thumb.dragging { cursor: grabbing; transform: translate(-50%, 0) scale(1.18); transition: none; }
      ::slotted([slot="icon"]) { width: 16px; height: 16px; }
      @media (prefers-reduced-motion: reduce) { .thumb { transition: none; } }
    </style>
    <div class="viewport" tabindex="0" aria-label="${escapeHtml(this.getAttribute("label") || "滚动区域")}"><slot></slot></div>
    <div class="rail" aria-hidden="true">
      <button class="arrow" data-dir="-1" tabindex="-1" aria-label="向上滚动">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5l8 10H4z"/></svg>
      </button>
      <div class="track"><div class="thumb"><slot name="icon"><span class="pct">0%</span></slot></div></div>
      <button class="arrow" data-dir="1" tabindex="-1" aria-label="向下滚动">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 19L4 9h16z"/></svg>
      </button>
    </div>`;
    const viewport = this.shadowRoot.querySelector(".viewport");
    const track = this.shadowRoot.querySelector(".track");
    const thumb = this.shadowRoot.querySelector(".thumb");
    const pct = this.shadowRoot.querySelector(".pct");
    const sync = () => {
      const p = this.progress;
      const travel = track.clientHeight - thumb.offsetHeight;
      thumb.style.top = `${Math.max(0, travel) * p}px`;
      if (pct) pct.textContent = `${Math.round(p * 100)}%`;
    };
    viewport.addEventListener("scroll", () => {
      sync();
      this.dispatchEvent(new CustomEvent("scroll", { bubbles: true, composed: true, detail: { progress: this.progress } }));
    }, { passive: true });
    requestAnimationFrame(sync);
    if (typeof ResizeObserver === "function") new ResizeObserver(sync).observe(viewport);
    this.shadowRoot.querySelectorAll(".arrow").forEach((btn) =>
      btn.addEventListener("click", () =>
        viewport.scrollBy({ top: Number(btn.dataset.dir) * viewport.clientHeight * 0.8, behavior: "smooth" })));
    track.addEventListener("pointerdown", (e) => {
      if (e.target === thumb || thumb.contains(e.target)) return;
      const rect = track.getBoundingClientRect();
      this.scrollToProgress(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
    });
    thumb.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      thumb.classList.add("dragging");
      thumb.setPointerCapture(e.pointerId);
      const move = (ev) => {
        const rect = track.getBoundingClientRect();
        this.scrollToProgress(Math.min(1, Math.max(0, (ev.clientY - rect.top) / rect.height)));
      };
      const up = () => {
        thumb.classList.remove("dragging");
        thumb.removeEventListener("pointermove", move);
        thumb.removeEventListener("pointerup", up);
      };
      thumb.addEventListener("pointermove", move);
      thumb.addEventListener("pointerup", up);
    });
  }
}
defineElement("md-scrollbar", MdScrollbar);

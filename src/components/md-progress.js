/**
 * <md-progress value="68" max="100" label="资源同步进度" color="primary|secondary|tertiary" size="sm|md|lg" indeterminate></md-progress>
 * <md-progress variant="circular" value="68"></md-progress>
 *
 * Material 3 progress indicator:
 * - Linear: 4px (default size) full-radius active bar on a
 *   surface-container-highest track, with a stop indicator dot at the
 *   track end and a small gap before it.
 * - Circular: 4px stroke, primary active arc on a tonal track.
 * - Optional label and percentage readout.
 */
import { CerlElement, defineElement, escapeHtml } from "../utils/dom.js";
export class MdProgress extends CerlElement {
  static get observedAttributes() {
    return ["value", "max", "label", "color", "size", "indeterminate", "variant"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    const max = Math.max(Number(this.getAttribute("max")) || 100, 1);
    const rawVal = Number(this.getAttribute("value") ?? 0);
    const pct = Math.min(100, Math.max(0, Math.round((rawVal / max) * 100)));
    const indeterminate = this.hasAttribute("indeterminate");
    const label = this.getAttribute("label") || "";
    const color = this.getAttribute("color") || "primary";
    const size = this.getAttribute("size") || "md";
    const circular = this.getAttribute("variant") === "circular";

    // Default (md) is the M3 4px linear height / 48px circular diameter;
    // sm/lg remain as restrained density options.
    const heightMap = { sm: "2px", md: "4px", lg: "6px" };
    const diameterMap = { sm: 32, md: 48, lg: 64 };
    const fillMap = {
      primary: "var(--md-sys-color-primary, #6750a4)",
      secondary: "var(--md-sys-color-secondary, #625b71)",
      tertiary: "var(--md-sys-color-tertiary, #7d5260)",
    };
    const fill = fillMap[color] || fillMap.primary;
    const height = heightMap[size] || heightMap.md;

    const head = label
      ? `<div class="head"><span class="label">${escapeHtml(label)}</span>${indeterminate ? '<span class="pct">处理中…</span>' : `<span class="pct">${pct}%</span>`}</div>`
      : "";
    const aria = indeterminate
      ? 'aria-busy="true"'
      : `aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${rawVal}"`;

    let body;
    if (circular) {
      const d = diameterMap[size] || diameterMap.md;
      const r = (d - 4) / 2;
      const circumference = 2 * Math.PI * r;
      const dash = indeterminate ? circumference * 0.75 : (pct / 100) * circumference;
      body = `
        <div class="circular" role="progressbar" aria-label="${escapeHtml(label || "进度")}" ${aria}>
          <svg class="ring ${indeterminate ? "indeterminate" : ""}" width="${d}" height="${d}" viewBox="0 0 ${d} ${d}" aria-hidden="true">
            <circle class="ring-track" cx="${d / 2}" cy="${d / 2}" r="${r}" />
            <circle class="ring-bar" cx="${d / 2}" cy="${d / 2}" r="${r}"
              stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" />
          </svg>
        </div>`;
    } else {
      // Leave a 4px gap between the active bar end and the stop dot.
      const barWidth =
        pct <= 0 ? "0" : pct >= 100 ? "100%" : `max(0px, calc(${pct}% - 4px))`;
      body = `
        <div class="track" role="progressbar" aria-label="${escapeHtml(label || "进度")}" ${aria}>
          <div class="bar ${indeterminate ? "indeterminate" : ""}" style="${indeterminate ? "" : `width: ${barWidth};`}"></div>
          ${indeterminate ? "" : '<span class="stop"></span>'}
        </div>`;
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }
        .head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
        }
        .label {
          font-size: 14px;
          line-height: 20px;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .pct {
          font-size: 12px;
          line-height: 16px;
          font-weight: 500;
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .track {
          position: relative;
          width: 100%;
          height: ${height};
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          overflow: hidden;
        }
        .bar {
          height: 100%;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: ${fill};
          transition: width var(--md-sys-motion-duration-default-effects, 220ms) ease;
        }
        .bar.indeterminate {
          position: absolute;
          width: 42%;
          left: -42%;
          animation: md-progress-indeterminate 1.55s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .stop {
          position: absolute;
          right: 0;
          top: 50%;
          width: ${height};
          height: ${height};
          transform: translateY(-50%);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: ${fill};
        }
        @keyframes md-progress-indeterminate {
          0% { left: -42%; width: 32%; }
          50% { left: 28%; width: 52%; }
          100% { left: 104%; width: 28%; }
        }
        .circular {
          display: flex;
          justify-content: center;
        }
        .ring { transform: rotate(-90deg); }
        .ring-track,
        .ring-bar {
          fill: none;
          stroke-width: 4px;
        }
        .ring-track { stroke: var(--md-sys-color-surface-container-highest, #e6e0e9); }
        .ring-bar {
          stroke: ${fill};
          stroke-linecap: round;
          transition: stroke-dasharray var(--md-sys-motion-duration-default-effects, 220ms) ease;
        }
        .ring.indeterminate {
          animation: md-progress-spin 1.4s linear infinite;
        }
        @keyframes md-progress-spin {
          from { transform: rotate(-90deg); }
          to { transform: rotate(270deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .bar.indeterminate { animation-duration: 3s; }
          .ring.indeterminate { animation-duration: 2.8s; }
        }
      </style>
      ${head}
      ${body}
    `;
  }
}

defineElement("md-progress", MdProgress);

/**
 * <md-progress value="68" max="100" label="资源同步进度" color="primary|secondary|tertiary" size="sm|md|lg" indeterminate></md-progress>
 *
 * cerlui standardized linear progress bar:
 * - Distinct capsule track (surface-container-highest) clearly separated from page background
 * - Smooth spring value transitions + fluid M3 indeterminate animation
 * - Optional label and monospace percentage readout
 */
export class MdProgress extends HTMLElement {
  static get observedAttributes() {
    return ["value", "max", "label", "color", "size", "indeterminate"];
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

    const heightMap = { sm: "6px", md: "8px", lg: "12px" };
    const fillMap = {
      primary: "var(--md-sys-color-primary, #6750a4)",
      secondary: "var(--md-sys-color-secondary, #625b71)",
      tertiary: "var(--md-sys-color-tertiary, #7d5260)",
    };

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }
        .head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.82rem;
        }
        .label {
          color: var(--md-sys-color-on-surface-variant, #49454f);
          font-weight: 500;
        }
        .pct {
          font-family: var(--md-sys-typescale-mono-font, monospace);
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .track {
          position: relative;
          width: 100%;
          height: ${heightMap[size] || heightMap.md};
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          overflow: hidden;
        }
        .bar {
          height: 100%;
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: ${fillMap[color] || fillMap.primary};
          width: ${indeterminate ? "42%" : `${pct}%`};
          transition: width var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.2, 0, 0, 1));
        }
        .bar.indeterminate {
          position: absolute;
          left: -42%;
          animation: cerlui-indeterminate 1.55s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @keyframes cerlui-indeterminate {
          0% { left: -42%; width: 32%; }
          50% { left: 28%; width: 52%; }
          100% { left: 104%; width: 28%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bar.indeterminate {
            animation-duration: 3s;
          }
        }
      </style>
      ${
        label
          ? `<div class="head"><span class="label">${label}</span>${indeterminate ? '<span class="pct">处理中…</span>' : `<span class="pct">${pct}%</span>`}</div>`
          : ""
      }
      <div
        class="track"
        role="progressbar"
        aria-label="${label || "进度"}"
        ${indeterminate ? 'aria-busy="true"' : `aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${rawVal}"`}
      >
        <div class="bar ${indeterminate ? "indeterminate" : ""}"></div>
      </div>
    `;
  }
}

if (!customElements.get("md-progress")) {
  customElements.define("md-progress", MdProgress);
}

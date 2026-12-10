/**
 * <md-loading-indicator> — cerlui Liquid Morphing Loading Indicator
 * Continuously rotates while fluidly morphing through organic M3 Expressive shapes
 * using closed Catmull-Rom cubic Bézier splines + spring overshoot physics.
 *
 * Attributes:
 *   variant: "contained" (default) | "plain"
 *   size:    "sm" | "md" (default) | "lg" | "xl"
 *   color:   "primary" (default) | "secondary" | "tertiary"
 *   speed:   "slow" | "normal" (default) | "fast"
 *   label:   Optional visible & accessible caption
 *   paused:  Boolean — pauses the animation loop
 */

import { prefersReducedMotion } from "../utils/motion.js";

const NUM_POINTS = 36;
const CENTER = 50;

/**
 * Sample N polar points for each iconic organic shape (all centered at 50,50).
 */
function samplePolar(radiusFn) {
  const pts = new Float32Array(NUM_POINTS * 2);
  for (let i = 0; i < NUM_POINTS; i++) {
    const theta = (i / NUM_POINTS) * Math.PI * 2;
    const r = radiusFn(theta);
    pts[i * 2] = CENTER + r * Math.cos(theta);
    pts[i * 2 + 1] = CENTER + r * Math.sin(theta);
  }
  return pts;
}

const SHAPES = [
  // 1. Soft 8-lobe scalloped burst
  samplePolar((t) => 33.5 + 5.2 * Math.cos(8 * t)),
  // 2. 4-leaf organic clover
  samplePolar((t) => 31.0 + 8.4 * Math.cos(4 * t)),
  // 3. Soft squircle (superellipse n=4)
  samplePolar((t) => {
    const c = Math.abs(Math.cos(t));
    const s = Math.abs(Math.sin(t));
    return 37.5 / Math.pow(Math.pow(c, 4) + Math.pow(s, 4), 0.25);
  }),
  // 4. 6-petal blossom cookie
  samplePolar((t) => 32.5 + 6.4 * Math.cos(6 * t)),
  // 5. Liquid pill / organic oval
  samplePolar((t) => {
    const a = 39.5;
    const b = 27.5;
    const c = Math.cos(t);
    const s = Math.sin(t);
    return (a * b) / Math.hypot(b * c, a * s);
  }),
  // 6. 3-lobe rounded trefoil
  samplePolar((t) => 31.5 + 7.8 * Math.cos(3 * t)),
  // 7. 5-petal liquid flower
  samplePolar((t) => 31.5 + 7.2 * Math.cos(5 * t)),
  // 8. 9-scallop wavy circle
  samplePolar((t) => 34.0 + 4.4 * Math.cos(9 * t)),
];

/**
 * Damped spring easing with liquid surface-tension overshoot (~1.07).
 */
function liquidSpringEase(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const damping = 6.2;
  const freq = 9.2;
  return 1 - Math.exp(-damping * t) * (Math.cos(freq * t) + (damping / freq) * Math.sin(freq * t));
}

function smoothEase(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Convert a closed loop of 2D points into a smooth Catmull-Rom cubic Bézier SVG path.
 */
function pointsToClosedSplinePath(pts) {
  const n = NUM_POINTS;
  let d = `M ${pts[0].toFixed(2)} ${pts[1].toFixed(2)}`;
  const tension = 1 / 6;

  for (let i = 0; i < n; i++) {
    const i0 = ((i - 1 + n) % n) * 2;
    const i1 = i * 2;
    const i2 = ((i + 1) % n) * 2;
    const i3 = ((i + 2) % n) * 2;

    const x0 = pts[i0], y0 = pts[i0 + 1];
    const x1 = pts[i1], y1 = pts[i1 + 1];
    const x2 = pts[i2], y2 = pts[i2 + 1];
    const x3 = pts[i3], y3 = pts[i3 + 1];

    const cp1x = x1 + (x2 - x0) * tension;
    const cp1y = y1 + (y2 - y0) * tension;
    const cp2x = x2 - (x3 - x1) * tension;
    const cp2y = y2 - (y3 - y1) * tension;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)} ${cp2x.toFixed(2)} ${cp2y.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  }

  return d + " Z";
}

const SPEED_MS = {
  slow: 1250,
  normal: 860,
  fast: 560,
};

const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      vertical-align: middle;
      --_size: 48px;
      --_shape-ratio: 0.72;
      --_container-bg: var(--md-sys-color-primary-container, #eaddff);
      --_indicator-color: var(--md-sys-color-on-primary-container, #21005d);
      font-family: var(--md-sys-typescale-plain-font, system-ui, sans-serif);
    }

    :host([size="sm"]) {
      --_size: 36px;
    }
    :host([size="md"]) {
      --_size: 48px;
    }
    :host([size="lg"]) {
      --_size: 64px;
    }
    :host([size="xl"]) {
      --_size: 84px;
    }

    :host([color="secondary"]) {
      --_container-bg: var(--md-sys-color-secondary-container, #e8def8);
      --_indicator-color: var(--md-sys-color-on-secondary-container, #1d192b);
    }

    :host([color="tertiary"]) {
      --_container-bg: var(--md-sys-color-tertiary-container, #ffd8e4);
      --_indicator-color: var(--md-sys-color-on-tertiary-container, #31111d);
    }

    :host([variant="plain"]) {
      --_indicator-color: var(--md-sys-color-primary, #6750a4);
    }

    :host([variant="plain"][color="secondary"]) {
      --_indicator-color: var(--md-sys-color-secondary, #625b71);
    }

    :host([variant="plain"][color="tertiary"]) {
      --_indicator-color: var(--md-sys-color-tertiary, #7d5260);
    }

    .shell {
      position: relative;
      width: var(--_size);
      height: var(--_size);
      border-radius: var(--md-sys-shape-corner-full, 9999px);
      background: var(--_container-bg);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition:
        background-color var(--md-sys-motion-duration-default-effects, 220ms) ease,
        transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, ease);
    }

    :host([variant="plain"]) .shell {
      background: transparent;
      --_shape-ratio: 0.92;
    }

    .spinner-svg {
      width: calc(var(--_size) * var(--_shape-ratio));
      height: calc(var(--_size) * var(--_shape-ratio));
      display: block;
      overflow: visible;
      will-change: transform;
    }

    .liquid-path {
      fill: var(--_indicator-color);
      transition: fill var(--md-sys-motion-duration-default-effects, 220ms) ease;
    }

    .caption {
      font-size: 0.8125rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant, #49454f);
      line-height: 1.3;
      text-align: center;
    }

    .caption:empty {
      display: none;
    }
  </style>
  <div class="shell" role="progressbar" aria-busy="true">
    <svg class="spinner-svg" viewBox="0 0 100 100" aria-hidden="true">
      <path class="liquid-path" d=""></path>
    </svg>
  </div>
  <span class="caption" part="label"></span>
`;

export class MdLoadingIndicator extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "size", "color", "speed", "label", "paused"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    this._shell = this.shadowRoot.querySelector(".shell");
    this._svg = this.shadowRoot.querySelector(".spinner-svg");
    this._path = this.shadowRoot.querySelector(".liquid-path");
    this._caption = this.shadowRoot.querySelector(".caption");

    this._rafId = null;
    this._lastTs = 0;
    this._elapsed = 0;
    this._isVisible = true;
    this._observer = null;
    this._workPts = new Float32Array(NUM_POINTS * 2);

    // Initial static shape so it renders immediately before first animation frame
    this._path.setAttribute("d", pointsToClosedSplinePath(SHAPES[0]));
  }

  connectedCallback() {
    this._syncLabel();
    if ("IntersectionObserver" in window) {
      this._observer = new IntersectionObserver(
        (entries) => {
          this._isVisible = entries.some((entry) => entry.isIntersecting);
          if (this._isVisible && !this.hasAttribute("paused")) {
            this._start();
          } else {
            this._stop();
          }
        },
        { threshold: 0.01 }
      );
      this._observer.observe(this);
    }
    if (!this.hasAttribute("paused")) {
      this._start();
    }
  }

  disconnectedCallback() {
    this._stop();
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
    }
  }

  attributeChangedCallback(name) {
    if (name === "label") {
      this._syncLabel();
    } else if (name === "paused") {
      if (this.hasAttribute("paused")) {
        this._stop();
      } else if (this.isConnected && this._isVisible) {
        this._start();
      }
    }
  }

  _syncLabel() {
    const label = this.getAttribute("label") || "";
    this._caption.textContent = label;
    this._shell.setAttribute("aria-label", label || "加载中");
  }

  _getStepDuration() {
    const speed = this.getAttribute("speed") || "normal";
    return SPEED_MS[speed] || SPEED_MS.normal;
  }

  _start() {
    if (this._rafId !== null) return;
    this._lastTs = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - this._lastTs, 64);
      this._lastTs = now;
      this._renderFrame(dt);
      this._rafId = requestAnimationFrame(tick);
    };
    this._rafId = requestAnimationFrame(tick);
  }

  _stop() {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  _renderFrame(dt) {
    const reduced = prefersReducedMotion();
    const stepMs = this._getStepDuration() * (reduced ? 1.8 : 1);
    this._elapsed += dt;

    const totalSteps = this._elapsed / stepMs;
    const stepIndex = Math.floor(totalSteps);
    const localT = totalSteps - stepIndex;

    const fromShape = SHAPES[stepIndex % SHAPES.length];
    const toShape = SHAPES[(stepIndex + 1) % SHAPES.length];

    // Hold briefly at the settled shape, then perform a liquid spring morph
    const morphWindow = 0.78;
    const rawMorphT = Math.min(localT / morphWindow, 1);
    const morphProgress = reduced ? smoothEase(rawMorphT) : liquidSpringEase(rawMorphT);

    // Subtle organic liquid surface wave during the active morph
    const waveAmp = reduced ? 0 : Math.sin(rawMorphT * Math.PI) * 1.9;
    const work = this._workPts;

    for (let i = 0; i < NUM_POINTS; i++) {
      const idx = i * 2;
      let x = fromShape[idx] + (toShape[idx] - fromShape[idx]) * morphProgress;
      let y = fromShape[idx + 1] + (toShape[idx + 1] - fromShape[idx + 1]) * morphProgress;

      if (waveAmp > 0.01) {
        const theta = (i / NUM_POINTS) * Math.PI * 2;
        const ripple = waveAmp * Math.sin(3 * theta - rawMorphT * Math.PI * 2);
        x += ripple * Math.cos(theta);
        y += ripple * Math.sin(theta);
      }

      work[idx] = x;
      work[idx + 1] = y;
    }

    this._path.setAttribute("d", pointsToClosedSplinePath(work));

    // Continuous rotation + synchronized rotational surge per shape morph beat
    const baseRotation = totalSteps * 54;
    const beatSurge = (stepIndex + (reduced ? rawMorphT : Math.min(morphProgress, 1.06))) * 36;
    const angle = (baseRotation + beatSurge) % 360;

    // Gentle liquid breathing scale on each morph beat
    const breath = reduced ? 1 : 1 + Math.sin(rawMorphT * Math.PI) * 0.045;

    this._svg.style.transform = `rotate(${angle.toFixed(2)}deg) scale(${breath.toFixed(4)})`;
  }
}

if (!customElements.get("md-loading-indicator")) {
  customElements.define("md-loading-indicator", MdLoadingIndicator);
}

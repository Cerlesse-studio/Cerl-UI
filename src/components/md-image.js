import { createSheet, adoptStyles } from "../utils/dom.js";

const IMAGE_SHEET = createSheet(`
  :host {
    display: block;
    width: var(--_img-width, 100%);
  }
  figure {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .frame {
    position: relative;
    width: 100%;
    height: var(--_img-height, auto);
    aspect-ratio: var(--_img-ratio, auto);
    border-radius: var(--_img-radius, var(--md-sys-shape-corner-medium, 12px));
    overflow: hidden;
    background-color: var(--md-sys-color-surface-container-high, #ece6f0);
    border: none;
  }
  .frame::before {
    content: "";
    position: absolute;
    inset: 0;
    background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
    opacity: var(--md-sys-pattern-opacity-strong, 0.20);
    -webkit-mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
    mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
    -webkit-mask-size: 180px 120px;
    mask-size: 180px 120px;
    pointer-events: none;
    transition: opacity 180ms ease, background-color 0.25s ease;
  }
  .frame.ready::before {
    opacity: 0;
  }
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: var(--_img-fit, cover);
    border-radius: inherit;
    opacity: 0;
    transition: opacity 200ms ease;
  }
  img.loaded {
    opacity: 1;
  }
  :host(:focus-visible) .frame {
    outline: 2px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: 2px;
  }
  .fallback {
    display: none;
    position: absolute;
    inset: 0;
    place-items: center;
    padding: 12px;
    text-align: center;
    font-family: var(--md-sys-typescale-plain-font, inherit);
    font-size: 14px;
    line-height: 20px;
    letter-spacing: 0.25px;
    color: var(--md-sys-color-on-surface-variant, #49454f);
  }
  .frame.error .fallback {
    display: grid;
  }
  figcaption {
    font-family: var(--md-sys-typescale-plain-font, inherit);
    font-size: 12px;
    line-height: 16px;
    letter-spacing: 0.4px;
    color: var(--md-sys-color-on-surface-variant, #49454f);
    padding: 0 2px;
  }
  figcaption:empty {
    display: none;
  }
`);

// Aligned with the M3 shape scale: small 8 / medium 12 / large 16 / extra-large 28.
const RADIUS_MAP = {
  none: "0px",
  sm: "var(--md-sys-shape-corner-small, 8px)",
  md: "var(--md-sys-shape-corner-medium, 12px)",
  lg: "var(--md-sys-shape-corner-large, 16px)",
  xl: "var(--md-sys-shape-corner-extra-large, 28px)",
};

/**
 * <md-image src="..." alt="..." radius="lg|md|sm|xl|none" ratio="16/9" fit="cover" loading="eager|lazy" caption="...">
 * Material 3 image: medium (12px) corners by default, flat
 * surface-container-high placeholder with a restrained pattern, fade-in only.
 * High-performance rounded image component:
 * - Shared constructable stylesheet (zero CSS re-parse across feeds)
 * - Persistent <img> node (attribute changes like radius/caption never re-fetch or re-fade the image)
 * - Defaults to eager + async decoding for instant display once data arrives
 */
export class MdImage extends HTMLElement {
  static get observedAttributes() {
    return ["src", "alt", "radius", "ratio", "fit", "caption", "width", "height", "loading"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, IMAGE_SHEET);
    this._initialized = false;
    this._currentSrc = null;
  }

  connectedCallback() {
    if (!this._initialized) {
      this._initDom();
    }
    this._syncAll();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this._initialized || oldVal === newVal) return;
    if (name === "src") {
      this._syncSrc();
    } else if (name === "alt") {
      this._syncAlt();
    } else if (name === "caption") {
      this._syncCaption();
    } else if (name === "loading") {
      if (this._img) this._img.loading = this.getAttribute("loading") || "eager";
    } else {
      this._syncLayoutVars();
    }
  }

  _initDom() {
    this._initialized = true;
    const figure = document.createElement("figure");
    const frame = document.createElement("div");
    frame.className = "frame";

    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = this.getAttribute("loading") || "eager";

    const fallback = document.createElement("div");
    fallback.className = "fallback";

    const figcaption = document.createElement("figcaption");

    frame.append(img, fallback);
    figure.append(frame, figcaption);
    this.shadowRoot.appendChild(figure);

    this._frame = frame;
    this._img = img;
    this._fallback = fallback;
    this._figcaption = figcaption;

    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        img.classList.add("loaded");
        frame.classList.add("ready");
        frame.classList.remove("error");
      }
    });
    img.addEventListener("error", () => {
      if (this.getAttribute("src")) {
        img.classList.remove("loaded");
        frame.classList.remove("ready");
        frame.classList.add("error");
      }
    });
  }

  _syncAll() {
    this._syncLayoutVars();
    this._syncAlt();
    this._syncCaption();
    this._syncSrc();
  }

  _syncLayoutVars() {
    const radiusKey = this.getAttribute("radius") || "md";
    const radius = RADIUS_MAP[radiusKey] || radiusKey;
    const ratio = this.getAttribute("ratio") || "auto";
    const fit = this.getAttribute("fit") || "cover";
    const width = this.getAttribute("width") || "100%";
    const height = this.getAttribute("height") || "auto";

    this.style.setProperty("--_img-radius", radius);
    this.style.setProperty("--_img-ratio", ratio);
    this.style.setProperty("--_img-fit", fit);
    this.style.setProperty("--_img-width", width);
    this.style.setProperty("--_img-height", height);
  }

  _syncAlt() {
    const alt = this.getAttribute("alt") || "";
    if (this._img) this._img.alt = alt;
    if (this._fallback) this._fallback.textContent = alt || "图片加载失败";
  }

  _syncCaption() {
    if (this._figcaption) {
      this._figcaption.textContent = this.getAttribute("caption") || "";
    }
  }

  _syncSrc() {
    const src = this.getAttribute("src") || "";
    if (!this._img || !this._frame) return;

    if (!src) {
      this._currentSrc = "";
      this._img.removeAttribute("src");
      this._img.classList.remove("loaded");
      this._frame.classList.remove("ready");
      this._frame.classList.add("error");
      return;
    }

    if (this._currentSrc === src && this._img.complete && this._img.naturalWidth > 0) {
      this._img.classList.add("loaded");
      this._frame.classList.add("ready");
      this._frame.classList.remove("error");
      return;
    }

    this._currentSrc = src;
    this._frame.classList.remove("error");
    this._img.loading = this.getAttribute("loading") || "eager";
    this._img.src = src;

    if (this._img.complete && this._img.naturalWidth > 0) {
      this._img.classList.add("loaded");
      this._frame.classList.add("ready");
    } else {
      this._img.classList.remove("loaded");
      this._frame.classList.remove("ready");
    }
  }
}

if (!customElements.get("md-image")) {
  customElements.define("md-image", MdImage);
}

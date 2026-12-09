/**
 * <md-image src="..." alt="..." radius="lg|md|sm|xl|none" ratio="16/9" fit="cover" caption="...">
 * Cerlesse rounded image component — defaults to rounded corners (14px), pure tonal surface placeholder, smooth load transition.
 */
export class MdImage extends HTMLElement {
  static get observedAttributes() {
    return ["src", "alt", "radius", "ratio", "fit", "caption", "width", "height"];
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
    const src = this.getAttribute("src") || "";
    const alt = this.getAttribute("alt") || "";
    const radiusKey = this.getAttribute("radius") || "lg";
    const ratio = this.getAttribute("ratio") || "";
    const fit = this.getAttribute("fit") || "cover";
    const caption = this.getAttribute("caption") || "";
    const width = this.getAttribute("width") || "100%";
    const height = this.getAttribute("height") || (ratio ? "auto" : "auto");

    const radiusMap = {
      none: "0px",
      sm: "4px",
      md: "8px",
      lg: "12px",
      xl: "16px",
    };
    const radius = radiusMap[radiusKey] || radiusKey;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: ${width};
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
          height: ${height};
          ${ratio ? `aspect-ratio: ${ratio};` : ""}
          border-radius: ${radius};
          overflow: hidden;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          border: none;
          transition: border-radius var(--md-sys-motion-duration-default-spatial, 460ms) var(--md-sys-motion-spring-default-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .frame::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: var(--md-sys-pattern-color, var(--md-sys-color-primary, #6750a4));
          opacity: 0.12;
          -webkit-mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
          mask-image: var(--md-sys-pattern-active, var(--md-sys-pattern-concentric));
          -webkit-mask-size: 180px 120px;
          mask-size: 180px 120px;
          pointer-events: none;
          transition: background-color 0.25s ease;
        }
        img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: ${fit};
          border-radius: inherit;
          opacity: 0;
          transform: scale(1.03);
          will-change: transform, opacity;
          transition:
            opacity var(--md-sys-motion-duration-slow-effects, 320ms) var(--md-sys-motion-spring-slow-effects, ease),
            transform var(--md-sys-motion-duration-slow-spatial, 620ms) var(--md-sys-motion-spring-slow-spatial, cubic-bezier(0.2, 0, 0, 1));
        }
        img.loaded {
          opacity: 1;
          transform: scale(1);
        }
        .frame:hover img.loaded {
          transform: scale(1.03);
        }
        .fallback {
          display: none;
          position: absolute;
          inset: 0;
          place-items: center;
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.84rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .frame.error .fallback {
          display: grid;
        }
        figcaption {
          font-family: var(--md-sys-typescale-plain-font, inherit);
          font-size: 0.82rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          padding: 0 2px;
        }
      </style>
      <figure>
        <div class="frame">
          ${src ? `<img src="${src}" alt="${alt}" loading="lazy" />` : ""}
          <div class="fallback">${alt || "图片加载失败"}</div>
        </div>
        ${caption ? `<figcaption>${caption}</figcaption>` : ""}
      </figure>
    `;

    const img = this.shadowRoot.querySelector("img");
    const frame = this.shadowRoot.querySelector(".frame");
    if (!img) {
      frame?.classList.add("error");
      return;
    }
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"));
      img.addEventListener("error", () => frame?.classList.add("error"));
    }
  }
}

if (!customElements.get("md-image")) {
  customElements.define("md-image", MdImage);
}

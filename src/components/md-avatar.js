/** <md-avatar name="刘小明" size="40" shape="circle|square" src="..."></md-avatar> */
export class MdAvatar extends HTMLElement {
  static observedAttributes = ["name", "size", "shape", "src"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  _render() {
    const name = this.getAttribute("name") || "";
    const size = Number(this.getAttribute("size")) || 40;
    const square = this.getAttribute("shape") === "square";
    const src = this.getAttribute("src");
    const initials = name.trim().slice(0, 2).toUpperCase() || "?";
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; flex: none; }
      .avatar { width: ${size}px; height: ${size}px; display: grid; place-items: center; overflow: hidden;
        border-radius: ${square ? "var(--md-sys-shape-corner-small, 8px)" : "50%"};
        background: var(--cerl-gradient, var(--md-sys-color-primary-container, #eaddff));
        color: #fff; font-family: var(--md-sys-typescale-plain-font, inherit);
        font-size: ${Math.round(size * 0.38)}px; font-weight: 650; user-select: none; }
      img { width: 100%; height: 100%; object-fit: cover; display: block; }
    </style>
    <span class="avatar" role="img" aria-label="${name}">${src ? `<img src="${src}" alt="" />` : initials}</span>`;
  }
}
if (!customElements.get("md-avatar")) customElements.define("md-avatar", MdAvatar);

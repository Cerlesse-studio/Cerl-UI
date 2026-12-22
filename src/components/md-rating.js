/** <md-rating value="4" max="5" readonly></md-rating> → change 事件 detail.value */
export class MdRating extends HTMLElement {
  static observedAttributes = ["value", "max", "readonly"];
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.shadowRoot.firstChild) this._render(); }
  get value() { return Number(this.getAttribute("value")) || 0; }
  set value(v) { this.setAttribute("value", String(v)); }
  _render() {
    const max = Number(this.getAttribute("max")) || 5;
    const readonly = this.hasAttribute("readonly");
    const star = (filled) => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"
        fill="${filled ? "var(--cerl-accent, #d99b00)" : "none"}"
        stroke="${filled ? "var(--cerl-accent, #d99b00)" : "var(--md-sys-color-outline, #79747e)"}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-flex; }
      .stars { display: inline-flex; gap: 2px; }
      button { border: none; background: none; padding: 3px; border-radius: var(--md-sys-shape-corner-small, 8px);
        cursor: ${readonly ? "default" : "pointer"}; display: grid; place-items: center;
        transition: transform 340ms var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34,1.56,0.64,1)); }
      ${readonly ? "" : "button:hover { transform: scale(1.18) rotate(-6deg); } button:active { transform: scale(0.88); transition-duration: 120ms; }"}
      button:focus-visible { outline: 2px solid var(--md-sys-color-primary, #6750a4); outline-offset: 1px; }
      @media (prefers-reduced-motion: reduce) { button { transition: none; } }
    </style>
    <span class="stars" role="${readonly ? "img" : "radiogroup"}" aria-label="评分 ${this.value} / ${max}">
      ${Array.from({ length: max }, (_, i) =>
        `<button type="button" data-v="${i + 1}" aria-label="${i + 1} 星" ${readonly ? "tabindex=\"-1\"" : ""}>${star(i < this.value)}</button>`).join("")}
    </span>`;
    if (!readonly) this.shadowRoot.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        this.value = Number(b.dataset.v);
        this.dispatchEvent(new CustomEvent("change", { bubbles: true, composed: true, detail: { value: this.value } }));
      }));
  }
}
if (!customElements.get("md-rating")) customElements.define("md-rating", MdRating);

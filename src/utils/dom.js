/**
 * cerlui DOM & Performance Utilities
 * - Constructable shared CSSStyleSheet caching (parses CSS once per component class, not per instance)
 * - Pre-upgrade property hydration (prevents "data loaded before custom element upgraded" blank UI)
 */

const SUPPORTS_ADOPTED_SHEETS =
  typeof CSSStyleSheet !== "undefined" &&
  "replaceSync" in CSSStyleSheet.prototype &&
  typeof ShadowRoot !== "undefined" &&
  "adoptedStyleSheets" in ShadowRoot.prototype;

/**
 * Create a reusable stylesheet object for a component class.
 */
export function createSheet(cssText) {
  if (SUPPORTS_ADOPTED_SHEETS) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(cssText);
    return { sheet, cssText };
  }
  return { sheet: null, cssText };
}

/**
 * Adopt a cached stylesheet into a ShadowRoot without re-parsing CSS on every render.
 */
export function adoptStyles(shadowRoot, styleHandle) {
  if (!shadowRoot || !styleHandle) return;
  if (styleHandle.sheet && SUPPORTS_ADOPTED_SHEETS) {
    if (!shadowRoot.adoptedStyleSheets.includes(styleHandle.sheet)) {
      shadowRoot.adoptedStyleSheets = [...shadowRoot.adoptedStyleSheets, styleHandle.sheet];
    }
    return;
  }
  if (!shadowRoot.querySelector("style[data-cerlui-sheet]")) {
    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-cerlui-sheet", "");
    styleEl.textContent = styleHandle.cssText;
    shadowRoot.prepend(styleEl);
  }
}

/**
 * Replay a JS property set before customElements.define() upgraded this element.
 * Fixes the classic Web Component race where async data arrives before element upgrade.
 */
export function upgradeProperty(el, prop) {
  if (Object.prototype.hasOwnProperty.call(el, prop)) {
    const value = el[prop];
    delete el[prop];
    el[prop] = value;
  }
}

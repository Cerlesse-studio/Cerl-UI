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

/* ------------------------------------------------------------------ */
/* Framework / SSR compatibility core                                  */
/* ------------------------------------------------------------------ */

/** True when a real DOM is available (browser, jsdom, happy-dom...). */
export const isBrowser =
  typeof window !== "undefined" &&
  typeof document !== "undefined" &&
  typeof HTMLElement !== "undefined";

/**
 * Base class for every cerlui component.
 *
 * - In the browser it is a plain HTMLElement subclass.
 * - On the server (SSR / Node / build-time prerender) HTMLElement does
 *   not exist; falling back to an empty class lets `import "cerlui-kit"`
 *   succeed instead of throwing ReferenceError. Components simply do
 *   not upgrade until the same bundle runs in a browser.
 * - Form-associated subclasses (static formAssociated = true) get an
 *   ElementInternals handle plus form / validity plumbing, so they
 *   participate in native <form> submission, reset and validation in
 *   every framework (and with no framework at all).
 */
const HTMLElementBase = isBrowser ? HTMLElement : class {};

export class CerlElement extends HTMLElementBase {
  constructor() {
    super();
    this._internals = null;
    if (isBrowser && this.constructor.formAssociated) {
      try {
        this._internals = this.attachInternals();
      } catch {
        this._internals = null; // older engine / jsdom without FACE support
      }
    }
  }

  /** The owning <form>, for form-associated components (else null). */
  get form() {
    return this._internals?.form ?? null;
  }

  get validity() {
    return this._internals?.validity ?? null;
  }

  get validationMessage() {
    return this._internals?.validationMessage ?? "";
  }

  get willValidate() {
    return this._internals?.willValidate ?? false;
  }

  checkValidity() {
    // Some engines (jsdom) expose attachInternals without the full
    // ElementInternals surface; degrade instead of throwing.
    return typeof this._internals?.checkValidity === "function"
      ? this._internals.checkValidity()
      : true;
  }

  reportValidity() {
    return typeof this._internals?.reportValidity === "function"
      ? this._internals.reportValidity()
      : true;
  }

  /** Push the current value into form data (no-op without internals). */
  _setFormValue(value, state) {
    try {
      this._internals?.setFormValue(value, state);
    } catch {
      /* engine without setFormValue: value still readable via .value */
    }
  }

  _setValidity(flags, message, anchor) {
    try {
      if (anchor) this._internals?.setValidity(flags, message, anchor);
      else this._internals?.setValidity(flags, message);
    } catch {
      try {
        this._internals?.setValidity(flags, message);
      } catch {
        /* validation is progressive enhancement */
      }
    }
  }

  _clearValidity() {
    try {
      this._internals?.setValidity({});
    } catch {
      /* ignore */
    }
  }

  /** Fieldset / form disabling propagates like a native control. */
  formDisabledCallback(disabled) {
    if (disabled) this.setAttribute("disabled", "");
    else this.removeAttribute("disabled");
  }

  formResetCallback() {
    this._formReset?.();
  }

  formStateRestoreCallback(state) {
    this._formRestore?.(state);
  }
}

/**
 * Idempotent, SSR-safe custom element registration.
 * Returns true when this call registered the element. Safe to call
 * from multiple bundles / micro-frontends / HMR reloads: the first
 * registration wins and later calls are no-ops instead of throwing
 * "already defined" DOMExceptions.
 */
export function defineElement(tagName, constructor) {
  if (!isBrowser || typeof customElements === "undefined") return false;
  if (customElements.get(tagName)) return false;
  try {
    customElements.define(tagName, constructor);
    return true;
  } catch {
    return false;
  }
}

/** Escape a value before interpolating it into innerHTML / attributes. */
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

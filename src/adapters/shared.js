/**
 * Shared prop/event plumbing for the framework adapters.
 * Frameworks differ in how they pass data to custom elements:
 * React 18 stringifies unknown props, Vue sets properties when the
 * key exists on the element, Angular binds properties, Svelte/Solid
 * set attributes or properties depending on syntax. Normalising here
 * gives every adapter identical, predictable behaviour.
 */

/** Props that must be assigned as JS properties, never attributes. */
export const PROPERTY_PROPS = new Set([
  "value",
  "checked",
  "selected",
  "open",
  "active",
  "indeterminate",
  "disabled",
  "required",
  "readonly",
  "data",
  "options",
]);

/** React-style handler prop -> DOM event name. */
export const EVENT_PROPS = {
  onChange: "change",
  onInput: "input",
  onSearch: "search",
  onClear: "clear",
  onClose: "close",
  onOpen: "open",
  onSort: "sort",
  onSelectionChange: "selection-change",
  onScroll: "scroll",
  onClick: "click",
  onFocus: "focus",
  onBlur: "blur",
  onKeyDown: "keydown",
  onKeyUp: "keyup",
};

export function isEventProp(key) {
  return key in EVENT_PROPS;
}

function attrName(key) {
  if (key === "className") return "class";
  if (key === "htmlFor") return "for";
  return key;
}

/**
 * Apply a props object to an element: property props as properties,
 * booleans as present/absent attributes, style objects merged,
 * everything else as attributes. Keys present in `prev` but missing
 * in `props` are removed. Event props are skipped (see bindEvents).
 */
export function applyProps(el, props = {}, prev = {}) {
  if (!el) return;
  for (const key of Object.keys(prev)) {
    if (key in props || isEventProp(key) || key === "children") continue;
    if (PROPERTY_PROPS.has(key)) {
      try { el[key] = key === "checked" || key === "selected" || key === "open" ? false : ""; } catch { /* read-only */ }
    } else if (key !== "style") {
      el.removeAttribute(attrName(key));
    }
  }
  for (const [key, value] of Object.entries(props)) {
    if (isEventProp(key) || key === "children" || value === undefined) continue;
    if (key === "style" && value && typeof value === "object") {
      Object.assign(el.style, value);
      continue;
    }
    if (PROPERTY_PROPS.has(key) || (value !== null && typeof value === "object")) {
      try { el[key] = value; } catch { /* fall through to attribute */ }
      continue;
    }
    const name = attrName(key);
    if (value === null || value === false) el.removeAttribute(name);
    else if (value === true) el.setAttribute(name, "");
    else el.setAttribute(name, String(value));
  }
}

/** Attribute-only view of props, safe to render into markup / SSR HTML. */
export function attributeProps(props = {}) {
  const out = {};
  for (const [key, value] of Object.entries(props)) {
    if (isEventProp(key) || key === "children" || value === undefined || value === null || value === false) continue;
    if (PROPERTY_PROPS.has(key) && typeof value === "object") continue;
    if (key === "style" || key === "className" || key === "id") { out[key] = value; continue; }
    out[attrName(key)] = value === true ? "" : value;
  }
  return out;
}

/**
 * Bind onXxx handler props as DOM listeners. Returns an unbind
 * function. Handlers receive the native CustomEvent (detail intact).
 */
export function bindEventProps(el, props = {}) {
  if (!el) return () => {};
  const bound = [];
  for (const [key, eventName] of Object.entries(EVENT_PROPS)) {
    const handler = props[key];
    if (typeof handler === "function") {
      el.addEventListener(eventName, handler);
      bound.push([eventName, handler]);
    }
  }
  return () => bound.forEach(([name, fn]) => el.removeEventListener(name, fn));
}

/** All cerlui tag names, for schemas / isCustomElement checks. */
export const CERLUI_TAGS = [
  "md-avatar", "md-badge", "md-button", "md-card", "md-checkbox",
  "md-chip", "md-dialog", "md-divider", "md-drawer", "md-fab",
  "md-icon-button", "md-image", "md-list", "md-list-item",
  "md-loading-indicator", "md-menu", "md-menu-item", "md-progress",
  "md-rating", "md-scrollbar", "md-search-bar", "md-segmented-button",
  "md-segmented-option", "md-select", "md-skeleton", "md-slider",
  "md-snackbar", "md-switch", "md-tab", "md-tab-panel", "md-table",
  "md-tabs", "md-text-field", "md-tooltip",
];

export function isCerluiTag(tag) {
  return CERLUI_TAGS.includes(tag);
}

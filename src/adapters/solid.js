/**
 * cerlui — Solid Integration
 *
 * Solid sets properties on custom elements and supports on:change
 * style listeners natively. This adapter adds a directive for
 * property props + handler props kept in sync, and re-exports the
 * theme helpers.
 *
 *   import "cerlui-kit/tokens.css";
 *   import { cerlui } from "cerlui-kit/solid";
 *   // <md-text-field use:cerlui={{ value: name(), onInput: ... }} />
 *
 * For reactive updates pass a getter: use:cerlui={() => ({...})}
 * is handled by Solid re-running the directive accessor; call
 * createSolidDirective(onCleanup) if you need cleanup registration
 * inside a reactive scope.
 */

import "../index.js";
import { applyProps, bindEventProps } from "./shared.js";

export function cerlui(el, accessor) {
  let prev = {};
  let unbind = () => {};
  const params = typeof accessor === "function" ? accessor() : accessor;
  applyProps(el, params || {}, prev);
  prev = { ...(params || {}) };
  unbind = bindEventProps(el, params || {});
  return () => unbind();
}

export function createSolidDirective(onCleanup) {
  return (el, accessor) => {
    const cleanup = cerlui(el, accessor);
    if (typeof onCleanup === "function") onCleanup(cleanup);
    return cleanup;
  };
}

export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export {
  M3_SCHEMES,
  M3_PATTERNS,
  applyTheme,
  applyPattern,
  getSchemeMeta,
  getThemeState,
  toggleColorMode,
  revealColorMode,
  showSnackbar,
} from "../index.js";

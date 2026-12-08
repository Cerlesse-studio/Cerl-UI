/**
 * @cerlesse/material-ui — React Integration Helper
 * Registers all M3 Web Components and provides a tiny event-binding helper for React 18/19.
 */

import "../index.js";

export function bindCustomEvents(ref, handlers = {}) {
  const el = ref?.current;
  if (!el) return () => {};
  const entries = Object.entries(handlers).filter(([, fn]) => typeof fn === "function");
  entries.forEach(([event, fn]) => el.addEventListener(event, fn));
  return () => {
    entries.forEach(([event, fn]) => el.removeEventListener(event, fn));
  };
}

export {
  M3_SCHEMES,
  applyTheme,
  getColorMode,
  setColorMode,
  toggleColorMode,
  exportThemeCSS,
  showSnackbar,
} from "../index.js";

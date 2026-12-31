/**
 * cerlui — React / Preact Integration
 *
 * Registers all Web Components and provides:
 * - bindCustomEvents(ref, handlers): bind custom events in React 18,
 *   where onChange etc. do not receive CustomEvent detail.
 * - createCerluiComponent(React, "md-text-field"): a controlled
 *   wrapper component with property props (value / checked / data /
 *   options as real JS values, not stringified attributes), onXxx
 *   handlers bound as DOM listeners, and ref forwarding.
 * - createCerluiComponents(React): wrappers for every component,
 *   keyed CerlButton / CerlTextField / ...
 * - createUseCerluiTheme(React): a hook tracking scheme/mode/pattern.
 *
 * The React object is passed in instead of imported, so this module
 * stays zero-dependency, SSR-safe, and works with Preact
 * (pass { forwardRef, useRef, useEffect, createElement: h } from
 * preact/compat + preact/hooks) as well as React 18 and 19.
 */

import "../index.js";
import { applyTheme, applyPattern, toggleColorMode, getThemeState } from "../theme/theme.js";
import {
  applyProps,
  attributeProps,
  bindEventProps,
  CERLUI_TAGS,
} from "./shared.js";

export function bindCustomEvents(ref, handlers = {}) {
  const el = ref?.current ?? ref;
  if (!el || typeof el.addEventListener !== "function") return () => {};
  const entries = Object.entries(handlers).filter(([, fn]) => typeof fn === "function");
  entries.forEach(([event, fn]) => el.addEventListener(event, fn));
  return () => {
    entries.forEach(([event, fn]) => el.removeEventListener(event, fn));
  };
}

function assignRef(ref, node) {
  if (!ref) return;
  if (typeof ref === "function") ref(node);
  else ref.current = node;
}

export function createCerluiComponent(React, tagName, options = {}) {
  const { forwardRef, useRef, useEffect, createElement } = React;
  if (!forwardRef || !useRef || !useEffect || !createElement) {
    throw new TypeError(
      "createCerluiComponent(React, tag): pass the React (or Preact compat) object with forwardRef/useRef/useEffect/createElement"
    );
  }
  const Component = forwardRef((props, forwardedRef) => {
    const innerRef = useRef(null);
    const prevProps = useRef({});

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return undefined;
      applyProps(el, props, prevProps.current);
      prevProps.current = props;
      return bindEventProps(el, props);
    });

    const { children, ...rest } = props;
    return createElement(
      tagName,
      {
        ...attributeProps(rest),
        ref: (node) => {
          innerRef.current = node;
          assignRef(forwardedRef, node);
        },
      },
      children
    );
  });
  Component.displayName =
    options.displayName ||
    "Cerl" +
      tagName
        .replace(/^md-/, "")
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join("");
  return Component;
}

/** Wrappers for all 34 tags: { CerlButton, CerlTextField, ... }. */
export function createCerluiComponents(React) {
  const out = {};
  for (const tag of CERLUI_TAGS) {
    const comp = createCerluiComponent(React, tag);
    out[comp.displayName] = comp;
  }
  return out;
}

/**
 * Hook factory: const useCerluiTheme = createUseCerluiTheme(React);
 * const { scheme, mode, pattern, setScheme, toggleMode, setPattern }
 *   = useCerluiTheme();
 */
export function createUseCerluiTheme(React) {
  const { useState, useEffect, useCallback } = React;
  return function useCerluiTheme() {
    const [state, setState] = useState(() => getThemeState());

    useEffect(() => {
      const root = document.documentElement;
      setState((prev) => ({
        scheme: root.getAttribute("data-scheme") || prev.scheme,
        mode: root.getAttribute("data-theme") === "dark" ? "dark" : "light",
        pattern: prev.pattern,
      }));
      const onTheme = (e) =>
        setState((prev) => ({ ...prev, scheme: e.detail.scheme, mode: e.detail.mode, pattern: e.detail.pattern }));
      const onPattern = (e) => setState((prev) => ({ ...prev, pattern: e.detail.pattern }));
      window.addEventListener("md-theme-change", onTheme);
      window.addEventListener("md-pattern-change", onPattern);
      return () => {
        window.removeEventListener("md-theme-change", onTheme);
        window.removeEventListener("md-pattern-change", onPattern);
      };
    }, []);

    return {
      ...state,
      setScheme: useCallback((scheme, mode) => applyTheme(scheme, mode), []),
      toggleMode: useCallback(() => toggleColorMode(), []),
      setPattern: useCallback((pattern) => applyPattern(pattern), []),
    };
  };
}

export { CERLUI_TAGS, isCerluiTag } from "./shared.js";

export {
  M3_SCHEMES,
  M3_PATTERNS,
  M3_SPRINGS,
  applyTheme,
  applyPattern,
  getSchemeMeta,
  getThemeState,
  getColorMode,
  setColorMode,
  toggleColorMode,
  revealColorMode,
  exportThemeCSS,
  showSnackbar,
  animateSpring,
  prefersReducedMotion,
} from "../index.js";

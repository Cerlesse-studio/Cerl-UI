/**
 * cerlui — Vue 3 Integration Plugin
 * Registers all Web Components and exposes theme, pattern & snackbar helpers to Vue apps.
 */

import * as Cerlui from "../index.js";

export function isCerluiElement(tag) {
  return tag.startsWith("md-");
}

export const CerluiPlugin = {
  install(app, options = {}) {
    if (options.scheme || options.mode) {
      Cerlui.applyTheme(options.scheme || "baseline", options.mode || "light");
    }
    if (options.pattern) {
      Cerlui.applyPattern(options.pattern);
    }
    app.config.globalProperties.$cerlui = Cerlui;
    app.provide("cerlui", Cerlui);
  },
};

// Backwards-compatible aliases
export const isCerlesseElement = isCerluiElement;
export const CerlesseMaterialPlugin = CerluiPlugin;

export * from "../index.js";

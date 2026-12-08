/**
 * @cerlesse/material-ui — Vue 3 Integration Plugin
 * Registers all M3 Web Components and exposes theme & snackbar helpers to Vue apps.
 */

import * as CerlesseUI from "../index.js";

export function isCerlesseElement(tag) {
  return tag.startsWith("md-");
}

export const CerlesseMaterialPlugin = {
  install(app, options = {}) {
    if (options.scheme || options.mode) {
      CerlesseUI.applyTheme(options.scheme || "blue", options.mode || "light");
    }
    app.config.globalProperties.$m3 = CerlesseUI;
    app.provide("cerlesse-m3", CerlesseUI);
  },
};

export * from "../index.js";

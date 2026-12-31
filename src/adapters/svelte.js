/**
 * cerlui — Svelte Integration
 *
 * Svelte handles custom elements natively; this adapter adds the
 * pieces Svelte does not do for you:
 * - `cerlui` action: property props (value/checked/data/options as
 *   real JS values) + onXxx event handlers, kept in sync on update.
 *
 *   <script>
 *     import "cerlui-kit/tokens.css";
 *     import { cerlui } from "cerlui-kit/svelte";
 *     let name = $state("cerlui");
 *   </script>
 *   <md-text-field label="名称"
 *     use:cerlui={{ value: name, onInput: (e) => (name = e.detail.value) }} />
 *
 * - Theme helpers re-exported for convenience.
 */

import "../index.js";
import { applyProps, bindEventProps } from "./shared.js";

export function cerlui(node, params = {}) {
  let prev = {};
  let unbind = () => {};
  const update = (next = {}) => {
    unbind();
    applyProps(node, next, prev);
    prev = { ...next };
    unbind = bindEventProps(node, next);
  };
  update(params);
  return {
    update,
    destroy() {
      unbind();
    },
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

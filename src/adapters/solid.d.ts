export * from "../index.js";
export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export function cerlui(
  el: HTMLElement,
  accessor: Record<string, unknown> | (() => Record<string, unknown>)
): () => void;
export function createSolidDirective(
  onCleanup?: (fn: () => void) => void
): typeof cerlui;

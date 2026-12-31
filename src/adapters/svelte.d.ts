export * from "../index.js";
export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export function cerlui(
  node: HTMLElement,
  params?: Record<string, unknown>
): { update(next?: Record<string, unknown>): void; destroy(): void };

import type { SchemeKey, PatternKey, ColorMode } from "../index.js";
export * from "../index.js";
export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export function bindCustomEvents(
  ref: { current: HTMLElement | null } | HTMLElement,
  handlers?: Record<string, (event: CustomEvent<any>) => void>
): () => void;
export function createCerluiComponent(
  React: any,
  tagName: string,
  options?: { displayName?: string }
): any;
export function createCerluiComponents(React: any): Record<string, any>;
export function createUseCerluiTheme(React: any): () => {
  scheme: SchemeKey;
  mode: ColorMode;
  pattern: PatternKey;
  setScheme: (scheme: SchemeKey, mode?: ColorMode) => void;
  toggleMode: () => void;
  setPattern: (pattern: PatternKey) => void;
};

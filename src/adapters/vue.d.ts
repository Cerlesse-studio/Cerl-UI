import type { SchemeKey, PatternKey, ColorMode } from "../index.js";
export * from "../index.js";
export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export function isCerluiElement(tag: string): boolean;
export const isCerlesseElement: typeof isCerluiElement;
export function createVueComponent(Vue: any, tagName: string): any;
export function createVueComponents(Vue: any): Record<string, any>;
export interface CerluiPluginOptions {
  scheme?: SchemeKey;
  mode?: ColorMode;
  pattern?: PatternKey;
  vue?: any;
  components?: boolean | Record<string, any>;
}
export const CerluiPlugin: { install(app: any, options?: CerluiPluginOptions): void };
export const CerlesseMaterialPlugin: typeof CerluiPlugin;

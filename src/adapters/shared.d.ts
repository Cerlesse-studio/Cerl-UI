export const PROPERTY_PROPS: Set<string>;
export const EVENT_PROPS: Record<string, string>;
export function isEventProp(key: string): boolean;
export function applyProps(el: HTMLElement, props?: Record<string, unknown>, prev?: Record<string, unknown>): void;
export function attributeProps(props?: Record<string, unknown>): Record<string, unknown>;
export function bindEventProps(el: HTMLElement, props?: Record<string, unknown>): () => void;
export const CERLUI_TAGS: string[];
export function isCerluiTag(tag: string): boolean;

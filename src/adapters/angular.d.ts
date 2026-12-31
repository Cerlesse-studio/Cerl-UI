export * from "../index.js";
export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export const CERLUI_ELEMENTS: string[];
export class CerluiControlValueAccessor {
  constructor(element: HTMLElement);
  element: HTMLElement;
  writeValue(value: unknown): void;
  registerOnChange(fn: (value: unknown) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
}

/**
 * cerlui — Angular Integration
 *
 * Angular renders custom elements once the module/component declares
 * CUSTOM_ELEMENTS_SCHEMA; property binding ([value], [checked],
 * [data]) and event binding ((change), (input)) then work directly,
 * and form-associated cerlui controls participate in native form
 * submission. For reactive/template forms (ngModel / formControl),
 * wrap CerluiControlValueAccessor in a directive:
 *
 *   import { Directive, ElementRef, forwardRef } from "@angular/core";
 *   import { NG_VALUE_ACCESSOR } from "@angular/forms";
 *   import { CerluiControlValueAccessor } from "cerlui-kit/angular";
 *
 *   @Directive({
 *     selector: "md-text-field[formControl], md-text-field[ngModel],"
 *             + "md-select[formControl], md-select[ngModel],"
 *             + "md-switch[formControl], md-checkbox[formControl],"
 *             + "md-slider[formControl]",
 *     providers: [{
 *       provide: NG_VALUE_ACCESSOR,
 *       useExisting: forwardRef(() => CerluiValueAccessorDirective),
 *       multi: true,
 *     }],
 *   })
 *   export class CerluiValueAccessorDirective
 *     extends CerluiControlValueAccessor {
 *     constructor(el: ElementRef) { super(el.nativeElement); }
 *   }
 *
 * Remember CUSTOM_ELEMENTS_SCHEMA in the component/module imports.
 * SSR (Angular Universal): importing this module on the server is
 * safe; elements upgrade on the client.
 */

import "../index.js";
import { CERLUI_TAGS } from "./shared.js";

const CHECKED_TAGS = new Set(["md-switch", "md-checkbox"]);

export class CerluiControlValueAccessor {
  constructor(element) {
    this.element = element;
    this._onChange = () => {};
    this._onTouched = () => {};
    this._bound = false;
  }

  _ensureBound() {
    if (this._bound || !this.element) return;
    this._bound = true;
    const read = () =>
      CHECKED_TAGS.has(this.element.tagName.toLowerCase())
        ? Boolean(this.element.checked)
        : this.element.value;
    this.element.addEventListener("change", () => this._onChange(read()));
    this.element.addEventListener("input", () => this._onChange(read()));
    this.element.addEventListener("blur", () => this._onTouched(), true);
  }

  writeValue(value) {
    if (!this.element) return;
    this._ensureBound();
    if (CHECKED_TAGS.has(this.element.tagName.toLowerCase())) {
      this.element.checked = Boolean(value);
    } else {
      this.element.value = value ?? "";
    }
  }

  registerOnChange(fn) {
    this._onChange = fn;
    this._ensureBound();
  }

  registerOnTouched(fn) {
    this._onTouched = fn;
    this._ensureBound();
  }

  setDisabledState(isDisabled) {
    if (this.element) this.element.disabled = Boolean(isDisabled);
  }
}

/** Selector list for CUSTOM_ELEMENTS_SCHEMA-free allowlist checks. */
export const CERLUI_ELEMENTS = CERLUI_TAGS;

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

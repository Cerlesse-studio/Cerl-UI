/**
 * cerlui — TypeScript declarations
 * Covers the JS API, component element classes, JSX intrinsic
 * elements (React / Preact / Solid), and HTMLElementTagNameMap.
 */

export type SchemeKey = "baseline" | "blue" | "sage" | "teal" | "amber" | "mono";
export type PatternKey = "concentric" | "arcs" | "waves" | "diamonds" | "capsules" | "halftone";
export type ColorMode = "light" | "dark";

export interface SchemeSignature { name: string; hex: string; note: string }
export interface SchemeMeta {
  key: SchemeKey;
  name: string;
  tagline: string;
  story: string;
  mood: string[];
  useCase: string;
  pattern: PatternKey;
  signature: SchemeSignature[];
}
export type SchemePalette = Record<string, string>;
export interface Scheme {
  name: string;
  tagline: string;
  story: string;
  mood: string[];
  useCase: string;
  pattern: PatternKey;
  signature: SchemeSignature[];
  light: SchemePalette;
  dark: SchemePalette;
}
export const M3_SCHEMES: Record<SchemeKey, Scheme>;
export const M3_PATTERNS: Record<PatternKey, { name: string; cssVar: string }>;

export function getSchemeMeta(schemeKey?: SchemeKey): SchemeMeta;
export function getThemeState(): { scheme: SchemeKey; pattern: PatternKey; mode: ColorMode };
export function getColorMode(target?: HTMLElement): ColorMode;
export function applyTheme(schemeKey?: SchemeKey, mode?: ColorMode, target?: HTMLElement): SchemePalette;
export function applyPattern(patternKey?: PatternKey, target?: HTMLElement): PatternKey;
export function setColorMode(mode: ColorMode, target?: HTMLElement): SchemePalette;
export function toggleColorMode(target?: HTMLElement): SchemePalette;
export function revealColorMode(
  mode: ColorMode,
  options?: { x?: number; y?: number; duration?: number; target?: HTMLElement }
): SchemePalette | ViewTransition;
export function exportThemeCSS(schemeKey?: SchemeKey, mode?: ColorMode): string;

export interface SpringParams { stiffness: number; damping: number; mass: number }
export const M3_SPRINGS: {
  fastSpatial: SpringParams;
  defaultSpatial: SpringParams;
  slowSpatial: SpringParams;
  fastEffects: SpringParams;
  defaultEffects: SpringParams;
};
export function animateSpring(options: {
  from?: number;
  to?: number;
  velocity?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
  precision?: number;
  onUpdate: (value: number) => void;
  onComplete?: () => void;
}): () => void;
export function prefersReducedMotion(): boolean;
export function showSnackbar(message: string, actionLabel?: string, duration?: number): void;

/* Compatibility core */
export const isBrowser: boolean;
export class CerlElement extends HTMLElement {
  readonly form: HTMLFormElement | null;
  readonly validity: ValidityState | null;
  readonly validationMessage: string;
  readonly willValidate: boolean;
  checkValidity(): boolean;
  reportValidity(): boolean;
}
export function defineElement(tagName: string, constructor: CustomElementConstructor): boolean;
export function escapeHtml(value: unknown): string;

/* Event detail helpers */
export type CerlValueEvent<T = string> = CustomEvent<{ value: T }>;
export type CerlCheckedEvent = CustomEvent<{ checked: boolean }>;
export type CerlSelectedEvent = CustomEvent<{ selected: boolean }>;

/* Component element classes */
export class MdButton extends CerlElement {
  variant: "filled" | "tonal" | "elevated" | "outlined" | "text";
  size: "md" | "lg";
  layout: "horizontal" | "vertical";
  href: string | null;
  type: string;
  name: string;
  value: string;
  disabled: boolean;
  click(): void;
}
export class MdFab extends CerlElement {
  variant: "primary" | "secondary" | "tertiary" | "surface";
  size: "small" | "medium" | "large";
  label: string;
  disabled: boolean;
}
export class MdIconButton extends CerlElement {
  variant: "standard" | "filled" | "tonal" | "outlined";
  selected: boolean;
  disabled: boolean;
  click(): void;
}
export class MdCard extends CerlElement {
  variant: "filled" | "tonal" | "elevated" | "outlined";
  textured: boolean | PatternKey;
  interactive: boolean;
}
export class MdChip extends CerlElement {
  variant: "filter" | "assist" | "suggestion";
  selected: boolean;
  disabled: boolean;
}
export class MdSegmentedOption extends CerlElement {
  value: string;
  selected: boolean;
  disabled: boolean;
}
export class MdSegmentedButton extends CerlElement {
  name: string;
  required: boolean;
  value: string;
}
export class MdTab extends CerlElement {
  value: string;
  active: boolean;
  disabled: boolean;
}
export class MdTabPanel extends CerlElement {
  value: string;
  active: boolean;
}
export class MdTabs extends CerlElement {
  variant: "primary" | "secondary";
  value: string;
  selectTab(tab: MdTab, animate?: boolean): void;
}
export class MdTextField extends CerlElement {
  variant: "filled" | "outlined";
  label: string;
  value: string;
  placeholder: string;
  type: string;
  helper: string;
  error: string;
  name: string;
  required: boolean;
  disabled: boolean;
  select(): void;
}
export interface MdSelectOption { value: string; label: string; disabled?: boolean }
export class MdSelect extends CerlElement {
  label: string;
  value: string;
  placeholder: string;
  helper: string;
  name: string;
  required: boolean;
  disabled: boolean;
  options: Array<string | MdSelectOption>;
}
export class MdSearchBar extends CerlElement {
  placeholder: string;
  value: string;
  shortcut: string;
  name: string;
  required: boolean;
  disabled: boolean;
}
export class MdSwitch extends CerlElement {
  checked: boolean;
  name: string;
  value: string;
  required: boolean;
  disabled: boolean;
}
export class MdCheckbox extends CerlElement {
  checked: boolean;
  indeterminate: boolean;
  name: string;
  value: string;
  required: boolean;
  disabled: boolean;
}
export class MdSlider extends CerlElement {
  min: number;
  max: number;
  value: number;
  step: number;
  label: string;
  name: string;
  disabled: boolean;
}
export class MdProgress extends CerlElement {
  value: number;
  max: number;
  label: string;
  color: "primary" | "secondary" | "tertiary";
  size: "sm" | "md" | "lg";
  variant: "linear" | "circular";
  indeterminate: boolean;
}
export class MdLoadingIndicator extends CerlElement {
  variant: "contained" | "plain";
  size: "sm" | "md" | "lg" | "xl";
  color: "primary" | "secondary" | "tertiary";
  speed: "slow" | "normal" | "fast";
  label: string;
  paused: boolean;
}
export class MdDialog extends CerlElement {
  open: boolean;
  headline: string;
  textured: boolean;
  show(): void;
  close(): void;
}
export class MdDrawer extends CerlElement {
  open: boolean;
  placement: "left" | "right";
  headline: string;
  variant: "modal" | "standard";
  textured: boolean;
  show(): void;
  close(): void;
  toggle(): void;
}
export class MdSnackbar extends CerlElement {
  show(message: string, actionLabel?: string, duration?: number): void;
  hide(): void;
}
export class MdMenuItem extends CerlElement {
  value: string;
  disabled: boolean;
}
export class MdMenu extends CerlElement {
  open: boolean;
  show(): void;
  close(): void;
  toggle(): void;
}
export class MdListItem extends CerlElement {
  headline: string;
  supporting: string;
  selected: boolean;
  disabled: boolean;
  clickable: boolean;
}
export class MdList extends CerlElement {}
export interface MdTableColumn {
  key: string;
  label: string;
  type?: "code" | "badge" | string;
  sortable?: boolean;
}
export interface MdTableData {
  columns: MdTableColumn[];
  rows: Array<Record<string, unknown> & { id?: string | number }>;
}
export class MdTable extends CerlElement {
  selectable: boolean;
  striped: boolean;
  variant: "outlined" | "plain" | "borderless";
  data: MdTableData;
  readonly selectedRows: Array<Record<string, unknown>>;
}
export class MdImage extends CerlElement {
  src: string;
  alt: string;
  radius: "none" | "sm" | "md" | "lg" | "xl" | string;
  ratio: string;
  fit: "cover" | "contain" | "fill" | "none" | "scale-down";
  caption: string;
  loading: "eager" | "lazy";
}
export class MdAvatar extends CerlElement {
  name: string;
  size: number;
  shape: "circle" | "square";
  src: string;
}
export class MdBadge extends CerlElement {
  variant: "primary" | "secondary" | "tertiary" | "neutral" | "error";
  size: "sm" | "md" | "small" | "large";
  dot: boolean;
}
export class MdTooltip extends CerlElement {
  text: string;
  position: "top" | "bottom" | "left" | "right";
}
export class MdRating extends CerlElement {
  value: number;
  max: number;
  readonly: boolean;
  name: string;
  required: boolean;
  disabled: boolean;
}
export class MdSkeleton extends CerlElement {
  variant: "text" | "circular" | "rect";
  width: string;
  height: string;
}
export class MdDivider extends CerlElement {
  inset: boolean;
  vertical: boolean;
  label: string;
}
export class MdScrollbar extends CerlElement {
  height: string;
  label: string;
  readonly progress: number;
  scrollToProgress(progress: number): void;
}

declare global {
  interface HTMLElementTagNameMap {
    "md-avatar": MdAvatar;
    "md-badge": MdBadge;
    "md-button": MdButton;
    "md-card": MdCard;
    "md-checkbox": MdCheckbox;
    "md-chip": MdChip;
    "md-dialog": MdDialog;
    "md-divider": MdDivider;
    "md-drawer": MdDrawer;
    "md-fab": MdFab;
    "md-icon-button": MdIconButton;
    "md-image": MdImage;
    "md-list": MdList;
    "md-list-item": MdListItem;
    "md-loading-indicator": MdLoadingIndicator;
    "md-menu": MdMenu;
    "md-menu-item": MdMenuItem;
    "md-progress": MdProgress;
    "md-rating": MdRating;
    "md-scrollbar": MdScrollbar;
    "md-search-bar": MdSearchBar;
    "md-segmented-button": MdSegmentedButton;
    "md-segmented-option": MdSegmentedOption;
    "md-select": MdSelect;
    "md-skeleton": MdSkeleton;
    "md-slider": MdSlider;
    "md-snackbar": MdSnackbar;
    "md-switch": MdSwitch;
    "md-tab": MdTab;
    "md-tab-panel": MdTabPanel;
    "md-table": MdTable;
    "md-tabs": MdTabs;
    "md-text-field": MdTextField;
    "md-tooltip": MdTooltip;
  }

  namespace JSX {
    interface CerlAttributes {
      [key: string]: unknown;
      id?: string;
      class?: string;
      className?: string;
      style?: string | Record<string, string | number>;
      slot?: string;
      children?: unknown;
      ref?: unknown;
      onChange?: (event: CustomEvent<any>) => void;
      onInput?: (event: CustomEvent<any>) => void;
      onSearch?: (event: CustomEvent<any>) => void;
      onClear?: (event: CustomEvent<any>) => void;
      onClose?: (event: CustomEvent<any>) => void;
      onOpen?: (event: CustomEvent<any>) => void;
      onSort?: (event: CustomEvent<any>) => void;
      onSelectionChange?: (event: CustomEvent<any>) => void;
      onScroll?: (event: CustomEvent<any>) => void;
      onClick?: (event: MouseEvent) => void;
    }
    type CerlProps<T> = Omit<Partial<T>, "children"> & CerlAttributes;
    interface IntrinsicElements {
      "md-avatar": CerlProps<MdAvatar>;
      "md-badge": CerlProps<MdBadge>;
      "md-button": CerlProps<MdButton>;
      "md-card": CerlProps<MdCard>;
      "md-checkbox": CerlProps<MdCheckbox>;
      "md-chip": CerlProps<MdChip>;
      "md-dialog": CerlProps<MdDialog>;
      "md-divider": CerlProps<MdDivider>;
      "md-drawer": CerlProps<MdDrawer>;
      "md-fab": CerlProps<MdFab>;
      "md-icon-button": CerlProps<MdIconButton>;
      "md-image": CerlProps<MdImage>;
      "md-list": CerlProps<MdList>;
      "md-list-item": CerlProps<MdListItem>;
      "md-loading-indicator": CerlProps<MdLoadingIndicator>;
      "md-menu": CerlProps<MdMenu>;
      "md-menu-item": CerlProps<MdMenuItem>;
      "md-progress": CerlProps<MdProgress>;
      "md-rating": CerlProps<MdRating>;
      "md-scrollbar": CerlProps<MdScrollbar>;
      "md-search-bar": CerlProps<MdSearchBar>;
      "md-segmented-button": CerlProps<MdSegmentedButton>;
      "md-segmented-option": CerlProps<MdSegmentedOption>;
      "md-select": CerlProps<MdSelect>;
      "md-skeleton": CerlProps<MdSkeleton>;
      "md-slider": CerlProps<MdSlider>;
      "md-snackbar": CerlProps<MdSnackbar>;
      "md-switch": CerlProps<MdSwitch>;
      "md-tab": CerlProps<MdTab>;
      "md-tab-panel": CerlProps<MdTabPanel>;
      "md-table": CerlProps<MdTable>;
      "md-tabs": CerlProps<MdTabs>;
      "md-text-field": CerlProps<MdTextField>;
      "md-tooltip": CerlProps<MdTooltip>;
    }
  }
}

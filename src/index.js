/**
 * cerlui — Main Entry Point
 * Registers all Web Components and exports classes, theme, pattern & spring physics utilities.
 */

export { MdButton } from "./components/md-button.js";
export { MdFab } from "./components/md-fab.js";
export { MdCard } from "./components/md-card.js";
export { MdSwitch } from "./components/md-switch.js";
export { MdTextField } from "./components/md-text-field.js";
export { MdChip } from "./components/md-chip.js";
export { MdSegmentedButton, MdSegmentedOption } from "./components/md-segmented-button.js";
export { MdTabs, MdTab, MdTabPanel } from "./components/md-tabs.js";
export { MdSlider } from "./components/md-slider.js";
export { MdDialog } from "./components/md-dialog.js";
export { MdSnackbar, showSnackbar } from "./components/md-snackbar.js";
export { MdImage } from "./components/md-image.js";
export { MdTable } from "./components/md-table.js";
export { MdSearchBar } from "./components/md-search-bar.js";
export { MdDrawer } from "./components/md-drawer.js";
export { MdLoadingIndicator } from "./components/md-loading-indicator.js";
export { MdSelect } from "./components/md-select.js";
export { MdCheckbox } from "./components/md-checkbox.js";
export { MdProgress } from "./components/md-progress.js";
export { MdBadge } from "./components/md-badge.js";
export { MdIconButton } from "./components/md-icon-button.js";
export { MdAvatar } from "./components/md-avatar.js";
export { MdDivider } from "./components/md-divider.js";
export { MdSkeleton } from "./components/md-skeleton.js";
export { MdList, MdListItem } from "./components/md-list.js";
export { MdMenu, MdMenuItem } from "./components/md-menu.js";
export { MdTooltip } from "./components/md-tooltip.js";
export { MdRating } from "./components/md-rating.js";
export { MdScrollbar } from "./components/md-scrollbar.js";

export {
  M3_SCHEMES,
  M3_PATTERNS,
  applyTheme,
  applyPattern,
  getSchemeMeta,
  getColorMode,
  setColorMode,
  toggleColorMode,
  revealColorMode,
  exportThemeCSS,
  getThemeState,
} from "./theme/theme.js";

export { M3_SPRINGS, animateSpring, prefersReducedMotion } from "./utils/motion.js";

export { CerlElement, defineElement, escapeHtml, isBrowser } from "./utils/dom.js";

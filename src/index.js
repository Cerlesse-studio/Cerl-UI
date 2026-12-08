/**
 * @cerlesse/material-ui — Main Entry Point
 * Registers all Material Design 3 Web Components and exports classes & theme utilities.
 */

export { MdButton } from "./components/md-button.js";
export { MdFab } from "./components/md-fab.js";
export { MdCard } from "./components/md-card.js";
export { MdSwitch } from "./components/md-switch.js";
export { MdTextField } from "./components/md-text-field.js";
export { MdChip } from "./components/md-chip.js";
export { MdSegmentedButton, MdSegmentedOption } from "./components/md-segmented-button.js";
export { MdTabs, MdTab } from "./components/md-tabs.js";
export { MdSlider } from "./components/md-slider.js";
export { MdDialog } from "./components/md-dialog.js";
export { MdSnackbar, showSnackbar } from "./components/md-snackbar.js";

export {
  M3_SCHEMES,
  applyTheme,
  getColorMode,
  setColorMode,
  toggleColorMode,
  exportThemeCSS,
} from "./theme/theme.js";

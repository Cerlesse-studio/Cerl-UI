import { createSheet, adoptStyles, upgradeProperty, CerlElement, defineElement } from "../utils/dom.js";

const TABLE_SHEET = createSheet(`
  :host { display: block; width: 100%; }
  .table-shell {
    background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
    border-radius: var(--md-sys-shape-corner-medium, 20px);
    overflow: hidden;
    border: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
  }
  :host([variant="plain"]) .table-shell,
  :host([variant="borderless"]) .table-shell {
    border: none;
  }
  .scroll-wrap {
    width: 100%;
    overflow-x: auto;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-family: var(--md-sys-typescale-plain-font, inherit);
    font-size: 14px;
    line-height: 20px;
    letter-spacing: 0.25px;
    color: var(--md-sys-color-on-surface, #1d1b20);
    text-align: left;
  }
  thead {
    background-color: var(--md-sys-color-surface-container, #f3edf7);
  }
  th {
    height: 52px;
    box-sizing: border-box;
    padding: 0 16px;
    font-family: var(--md-sys-typescale-plain-font, inherit);
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    letter-spacing: 0.5px;
    color: var(--md-sys-color-on-surface-variant, #49454f);
    white-space: nowrap;
    user-select: none;
    border-bottom: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
  }
  .sort-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    padding: 2px 4px;
    margin: -2px -4px;
    border-radius: var(--md-sys-shape-corner-extra-small, 10px);
    transition: color 0.15s ease;
  }
  .sort-btn:hover { color: var(--md-sys-color-on-surface, #1d1b20); }
  .sort-btn:focus-visible {
    outline: 2px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: 2px;
  }
  .sort-icon {
    display: inline-block;
    font-size: 0.75rem;
    opacity: 0.45;
    transition:
      transform 0.15s ease,
      opacity 0.15s ease;
  }
  .sort-btn.active .sort-icon {
    opacity: 1;
    color: var(--md-sys-color-primary, #6750a4);
  }
  .sort-btn.desc .sort-icon {
    transform: rotate(180deg);
  }
  tbody tr {
    border-top: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
    transition: background-color 0.15s ease;
  }
  tbody tr:first-child { border-top: none; }
  :host([striped]) tbody tr:nth-child(even) {
    background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
  }
  tbody tr:hover,
  :host([striped]) tbody tr:hover {
    background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
  }
  tbody tr.selected,
  :host([striped]) tbody tr.selected {
    background-color: var(--md-sys-color-secondary-container, #e8def8);
    color: var(--md-sys-color-on-secondary-container, #1d192b);
  }
  tbody tr.selected:hover,
  :host([striped]) tbody tr.selected:hover {
    background-color: color-mix(in srgb, var(--md-sys-color-on-secondary-container, #1d192b) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), var(--md-sys-color-secondary-container, #e8def8));
  }
  td {
    height: 52px;
    box-sizing: border-box;
    padding: 0 16px;
    vertical-align: middle;
    white-space: nowrap;
  }
  .check-col { width: 44px; padding-right: 4px; }
  .checkbox {
    width: 18px;
    height: 18px;
    box-sizing: border-box;
    border-radius: 6px;
    border: 2px solid var(--md-sys-color-on-surface-variant, #49454f);
    background: none;
    color: var(--md-sys-color-on-primary, #ffffff);
    display: inline-grid;
    place-items: center;
    cursor: pointer;
    padding: 0;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease;
  }
  .checkbox:hover {
    background-color: color-mix(in srgb, var(--md-sys-color-on-surface, #1d1b20) calc(var(--md-sys-state-hover-opacity, 0.08) * 100%), transparent);
  }
  .checkbox:focus-visible {
    outline: 2px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: 2px;
  }
  .checkbox.checked {
    background-color: var(--md-sys-color-primary, #6750a4);
    border-color: var(--md-sys-color-primary, #6750a4);
  }
  .checkbox span {
    opacity: 0;
    transition: opacity 0.12s ease;
  }
  .checkbox.checked span {
    opacity: 1;
  }
  .cell-code {
    font-family: var(--md-sys-typescale-mono-font, monospace);
    font-size: 0.8rem;
    padding: 3px 7px;
    border-radius: var(--md-sys-shape-corner-extra-small, 10px);
    background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
    color: var(--md-sys-color-on-surface, #1d1b20);
  }
  .badge {
    display: inline-flex;
    align-items: center;
    height: 24px;
    padding: 0 9px;
    border-radius: var(--md-sys-shape-corner-small, 14px);
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    letter-spacing: 0.5px;
    border: none;
  }
  .badge-primary {
    background-color: var(--md-sys-color-primary-container, #eaddff);
    color: var(--md-sys-color-on-primary-container, #21005d);
  }
  .badge-secondary {
    background-color: var(--md-sys-color-secondary-container, #e8def8);
    color: var(--md-sys-color-on-secondary-container, #1d192b);
  }
  .badge-tertiary {
    background-color: var(--md-sys-color-tertiary-container, #ffd8e4);
    color: var(--md-sys-color-on-tertiary-container, #31111d);
  }
  .footer-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 52px;
    box-sizing: border-box;
    padding: 0 16px;
    border-top: 1px solid var(--md-sys-stroke-subtle, color-mix(in srgb, var(--md-sys-color-outline-variant, #cac4d0) 32%, transparent));
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    letter-spacing: 0.5px;
    color: var(--md-sys-color-on-surface-variant, #49454f);
  }
  .empty {
    padding: 28px 16px;
    text-align: center;
    color: var(--md-sys-color-on-surface-variant, #49454f);
  }
`);

/**
 * <md-table selectable striped variant="outlined|plain"></md-table>
 * Launcher-style data table: medium (20px) tonal container, faint stroke, 52px rows,
 * label-medium headers, body-medium cells, 8% hover state layer.
 * High-performance Data Table Web Component:
 * - Shared constructable CSSStyleSheet (zero CSS re-parse on sort/filter/data update)
 * - Pre-upgrade .data property hydration (prevents blank table when data loads before upgrade)
 * - Single delegated click listener for instant interaction
 */
export class MdTable extends CerlElement {
  static get observedAttributes() {
    return ["selectable", "striped", "variant"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, TABLE_SHEET);

    this._columns = [];
    this._rows = [];
    this._selectedIds = new Set();
    this._sortKey = "";
    this._sortDir = "asc";

    this._shell = document.createElement("div");
    this._shell.className = "table-shell";
    this.shadowRoot.appendChild(this._shell);

    this._shell.addEventListener("click", (e) => {
      const selectAll = e.target.closest("[data-select-all]");
      if (selectAll) {
        this._toggleAll();
        return;
      }
      const rowBtn = e.target.closest("[data-row-id]");
      if (rowBtn) {
        this._toggleRow(rowBtn.dataset.rowId);
        return;
      }
      const sortBtn = e.target.closest("[data-sort]");
      if (sortBtn) {
        this._toggleSort(sortBtn.dataset.sort);
      }
    });
  }

  set data({ columns = [], rows = [] } = {}) {
    this._columns = columns;
    this._rows = rows;
    this._selectedIds.clear();
    this.render();
  }

  get data() {
    return { columns: this._columns, rows: this._rows };
  }

  get selectedRows() {
    return this._rows.filter((r, i) => this._selectedIds.has(String(r.id ?? i)));
  }

  connectedCallback() {
    upgradeProperty(this, "data");
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  _getSortedRows() {
    if (!this._sortKey) return this._rows;
    const key = this._sortKey;
    const dir = this._sortDir === "asc" ? 1 : -1;
    return [...this._rows].sort((a, b) => {
      const va = String(a[key] ?? "");
      const vb = String(b[key] ?? "");
      return va.localeCompare(vb, "zh-CN", { numeric: true }) * dir;
    });
  }

  _toggleSort(key) {
    if (this._sortKey === key) {
      this._sortDir = this._sortDir === "asc" ? "desc" : "asc";
    } else {
      this._sortKey = key;
      this._sortDir = "asc";
    }
    this.render();
    this.dispatchEvent(
      new CustomEvent("sort", {
        detail: { key: this._sortKey, direction: this._sortDir },
        bubbles: true,
        composed: true,
      })
    );
  }

  _toggleRow(id) {
    if (this._selectedIds.has(id)) this._selectedIds.delete(id);
    else this._selectedIds.add(id);
    this.render();
    this._emitSelection();
  }

  _toggleAll() {
    const allIds = this._rows.map((r, i) => String(r.id ?? i));
    if (this._selectedIds.size === allIds.length && allIds.length > 0) {
      this._selectedIds.clear();
    } else {
      allIds.forEach((id) => this._selectedIds.add(id));
    }
    this.render();
    this._emitSelection();
  }

  _emitSelection() {
    this.dispatchEvent(
      new CustomEvent("selection-change", {
        detail: { selected: this.selectedRows, count: this._selectedIds.size },
        bubbles: true,
        composed: true,
      })
    );
  }

  _escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  _renderCell(col, row) {
    const val = this._escapeHtml(row[col.key] ?? "");
    if (col.type === "badge") {
      const tone = this._escapeHtml(row[`${col.key}Tone`] || "primary");
      return `<span class="badge badge-${tone}">${val}</span>`;
    }
    if (col.type === "code") {
      return `<code class="cell-code">${val}</code>`;
    }
    return val;
  }

  render() {
    const selectable = this.hasAttribute("selectable");
    const rows = this._getSortedRows();
    const allChecked = rows.length > 0 && this._selectedIds.size === rows.length;

    this._shell.innerHTML = `
      <div class="scroll-wrap">
        <table>
          <thead>
            <tr>
              ${
                selectable
                  ? `<th class="check-col">
                      <button class="checkbox ${allChecked ? "checked" : ""}" data-select-all type="button" aria-label="全选">
                        <span>✓</span>
                      </button>
                    </th>`
                  : ""
              }
              ${this._columns
                .map((col) => {
                  const label = this._escapeHtml(col.label);
                  if (col.sortable) {
                    const isActive = this._sortKey === col.key;
                    const dirClass = isActive ? `active ${this._sortDir}` : "";
                    return `<th>
                      <button class="sort-btn ${dirClass}" data-sort="${this._escapeHtml(col.key)}" type="button">
                        <span>${label}</span>
                        <span class="sort-icon">▲</span>
                      </button>
                    </th>`;
                  }
                  return `<th>${label}</th>`;
                })
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${
              rows.length === 0
                ? `<tr><td class="empty" colspan="${this._columns.length + (selectable ? 1 : 0)}">暂无数据</td></tr>`
                : rows
                    .map((row, idx) => {
                      const id = String(row.id ?? idx);
                      const checked = this._selectedIds.has(id);
                      return `<tr class="${checked ? "selected" : ""}">
                        ${
                          selectable
                            ? `<td class="check-col">
                                <button class="checkbox ${checked ? "checked" : ""}" data-row-id="${this._escapeHtml(id)}" type="button" aria-label="选择该行">
                                  <span>✓</span>
                                </button>
                              </td>`
                            : ""
                        }
                        ${this._columns.map((col) => `<td>${this._renderCell(col, row)}</td>`).join("")}
                      </tr>`;
                    })
                    .join("")
            }
          </tbody>
        </table>
      </div>
      <div class="footer-bar">
        <span>共 ${rows.length} 条记录${selectable ? ` · 已选 ${this._selectedIds.size} 项` : ""}</span>
        <span>点击表头可排序</span>
      </div>
    `;
  }
}

defineElement("md-table", MdTable);

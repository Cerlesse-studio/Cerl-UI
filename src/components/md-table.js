/**
 * <md-table selectable striped></md-table>
 * Cerlesse Material Design 3 Data Table Web Component:
 * - Pure tonal container (16px radius) distinct from base page surface
 * - Interactive column sorting with spring arrow rotation
 * - Pure-color 4px rounded checkboxes with select-all & row highlight
 * - Responsive horizontal scroll + footer summary bar
 */
export class MdTable extends HTMLElement {
  static get observedAttributes() {
    return ["selectable", "striped"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._columns = [];
    this._rows = [];
    this._selectedIds = new Set();
    this._sortKey = "";
    this._sortDir = "asc";
  }

  set data({ columns = [], rows = [] } = {}) {
    this._columns = columns;
    this._rows = rows;
    this._selectedIds.clear();
    this.render();
  }

  get selectedRows() {
    return this._rows.filter((r, i) => this._selectedIds.has(String(r.id ?? i)));
  }

  connectedCallback() {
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

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }
        .table-shell {
          background-color: var(--md-sys-color-surface-container-low, #f7f2fa);
          border-radius: var(--md-sys-shape-corner-large, 16px);
          overflow: hidden;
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
          font-size: 0.875rem;
          color: var(--md-sys-color-on-surface, #1d1b20);
          text-align: left;
        }
        thead {
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
        }
        th {
          padding: 13px 16px;
          font-family: var(--md-sys-typescale-brand-font, inherit);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--md-sys-color-on-surface-variant, #49454f);
          white-space: nowrap;
          user-select: none;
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
          border-radius: 4px;
          transition: color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        .sort-btn:hover { color: var(--md-sys-color-primary, #6750a4); }
        .sort-icon {
          display: inline-block;
          font-size: 0.75rem;
          opacity: 0.45;
          transition:
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
            opacity 150ms ease;
        }
        .sort-btn.active .sort-icon {
          opacity: 1;
          color: var(--md-sys-color-primary, #6750a4);
        }
        .sort-btn.desc .sort-icon {
          transform: rotate(180deg);
        }
        tbody tr {
          border-top: 1px solid var(--md-sys-stroke-subtle, rgba(202, 196, 208, 0.55));
          transition: background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease;
        }
        tbody tr:hover {
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
        }
        tbody tr.selected {
          background-color: color-mix(in srgb, var(--md-sys-color-secondary-container, #e8def8) 65%, transparent);
        }
        td {
          padding: 13px 16px;
          vertical-align: middle;
          white-space: nowrap;
        }
        .check-col { width: 44px; padding-right: 4px; }
        .checkbox {
          width: 18px;
          height: 18px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          border: none;
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          color: var(--md-sys-color-on-primary, #ffffff);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
          padding: 0;
          font-size: 11px;
          font-weight: 700;
          transition:
            background-color var(--md-sys-motion-duration-fast-effects, 150ms) ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .checkbox:active { transform: scale(0.88); }
        .checkbox.checked {
          background-color: var(--md-sys-color-primary, #6750a4);
          transform: scale(1.04);
        }
        .checkbox span {
          opacity: 0;
          transform: scale(0.4);
          transition:
            opacity 120ms ease,
            transform var(--md-sys-motion-duration-fast-spatial, 340ms) var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1));
        }
        .checkbox.checked span {
          opacity: 1;
          transform: scale(1);
        }
        .cell-code {
          font-family: var(--md-sys-typescale-mono-font, monospace);
          font-size: 0.8rem;
          padding: 3px 7px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
          color: var(--md-sys-color-on-surface, #1d1b20);
        }
        .badge {
          display: inline-flex;
          align-items: center;
          height: 24px;
          padding: 0 9px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          font-size: 0.75rem;
          font-weight: 600;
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
          padding: 11px 16px;
          background-color: var(--md-sys-color-surface-container-high, #ece6f0);
          font-size: 0.8rem;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
        .empty {
          padding: 28px 16px;
          text-align: center;
          color: var(--md-sys-color-on-surface-variant, #49454f);
        }
      </style>
      <div class="table-shell">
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
                    if (col.sortable) {
                      const isActive = this._sortKey === col.key;
                      const dirClass = isActive ? `active ${this._sortDir}` : "";
                      return `<th>
                        <button class="sort-btn ${dirClass}" data-sort="${col.key}" type="button">
                          <span>${col.label}</span>
                          <span class="sort-icon">▲</span>
                        </button>
                      </th>`;
                    }
                    return `<th>${col.label}</th>`;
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
                                  <button class="checkbox ${checked ? "checked" : ""}" data-row-id="${id}" type="button" aria-label="选择该行">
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
      </div>
    `;

    this.shadowRoot.querySelector("[data-select-all]")?.addEventListener("click", () => this._toggleAll());
    this.shadowRoot.querySelectorAll("[data-row-id]").forEach((btn) => {
      btn.addEventListener("click", () => this._toggleRow(btn.dataset.rowId));
    });
    this.shadowRoot.querySelectorAll("[data-sort]").forEach((btn) => {
      btn.addEventListener("click", () => this._toggleSort(btn.dataset.sort));
    });
  }
}

if (!customElements.get("md-table")) {
  customElements.define("md-table", MdTable);
}

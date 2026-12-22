import {
  applyTheme,
  applyPattern,
  M3_SCHEMES,
  M3_PATTERNS,
  toggleColorMode,
  revealColorMode,
  getColorMode,
  exportThemeCSS,
  showSnackbar,
} from "./src/index.js";

document.addEventListener("DOMContentLoaded", () => {
  const themeIcon = document.getElementById("theme-icon");

  function syncThemeIcon() {
    const isDark = getColorMode() === "dark";
    if (!themeIcon) return;
    themeIcon.innerHTML = isDark
      ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>'
      : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
  }

  function syncRoleReadouts(palette) {
    const setHex = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val.toUpperCase();
    };
    setHex("hex-primary", palette.primary);
    setHex("hex-primary-container", palette.primaryContainer);
    setHex("hex-secondary-container", palette.secondaryContainer);
    setHex("hex-tertiary-container", palette.tertiaryContainer);
    setHex("hex-accent", palette.accent);
    setHex("hex-accent2", palette.accent2);
  }

  // 每套方案的独特内容：故事、情绪词、标志色与适用场景
  function syncThemeStory(meta) {
    if (!meta) return;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || "";
    };
    setText("theme-story-name", meta.name);
    setText("theme-story-tagline", meta.tagline);
    setText("theme-story-text", meta.story);
    setText(
      "theme-story-meta",
      `适用场景：${meta.useCase} · 配对纹理：${M3_PATTERNS[meta.pattern]?.name || meta.pattern}（点击标志色可复制色值）`
    );
    const moodEl = document.getElementById("theme-story-mood");
    if (moodEl) {
      moodEl.replaceChildren(
        ...(meta.mood || []).map((word) => {
          const span = document.createElement("span");
          span.textContent = word;
          return span;
        })
      );
    }
    const sigEl = document.getElementById("theme-signature");
    if (sigEl) {
      sigEl.replaceChildren(
        ...(meta.signature || []).map((color) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "m3-signature-chip";
          chip.title = `复制 ${color.name} ${color.hex}`;
          const swatch = document.createElement("span");
          swatch.className = "m3-signature-swatch";
          swatch.style.background = color.hex;
          const label = document.createElement("span");
          const name = document.createElement("b");
          name.textContent = `${color.name} · ${color.note}`;
          const hex = document.createElement("small");
          hex.textContent = color.hex;
          label.append(name, hex);
          chip.append(swatch, label);
          chip.addEventListener("click", () => {
            navigator.clipboard?.writeText(color.hex);
            showSnackbar(`已复制标志色 ${color.name} ${color.hex}`);
          });
          return chip;
        })
      );
    }
  }

  function syncPatternPicker(patternKey) {
    document.querySelectorAll("#pattern-picker md-segmented-option").forEach((opt) => {
      opt.selected = opt.getAttribute("value") === patternKey;
    });
  }

  window.addEventListener("md-theme-change", (e) => {
    syncThemeIcon();
    syncRoleReadouts(e.detail.palette);
    syncThemeStory(e.detail.meta);
  });

  // Theme Toggle
  document.getElementById("theme-toggle")?.addEventListener("click", (e) => {
    const next = getColorMode() === "dark" ? "light" : "dark";
    revealColorMode(next, { x: e.clientX, y: e.clientY });
  });

  // Scheme Selector（切换方案时自动配对该方案的专属纹理）
  document.querySelectorAll("[data-scheme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-scheme]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyTheme(btn.dataset.scheme);
      const meta = M3_SCHEMES[btn.dataset.scheme];
      if (meta?.pattern) {
        applyPattern(meta.pattern);
        syncPatternPicker(meta.pattern);
      }
    });
  });

  // Global Geometric Texture Pattern Switcher
  document.getElementById("pattern-picker")?.addEventListener("change", (e) => {
    const key = applyPattern(e.detail.value);
    showSnackbar(`已切换全局纹理：${M3_PATTERNS[key]?.name || key}`);
  });

  // Navigation Rail Active State + section page transitions:
  // sections rise in with a spring curve as they enter, nav follows scroll.
  const railItems = document.querySelectorAll(".rail-item[data-nav]");
  const navTitles = { home: "首页", components: "组件", theming: "主题", frameworks: "框架" };
  const setActiveNav = (key) => {
    railItems.forEach((i) => i.classList.toggle("active", i.dataset.nav === key));
    const titleEl = document.getElementById("topbar-title");
    if (titleEl && navTitles[key]) titleEl.textContent = navTitles[key];
  };
  document.getElementById("topbar-search")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = (document.getElementById("topbar-search-input")?.value || "").trim().toLowerCase();
    if (!q) return;
    const themeWords = ["主题", "配色", "颜色", "纹理", "theme", "color", "pattern"];
    const target = themeWords.some((w) => q.includes(w)) ? "theming" : "components";
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(target);
  });
  railItems.forEach((item) => {
    item.addEventListener("click", () => setActiveNav(item.dataset.nav));
  });
  const sections = document.querySelectorAll(".m3-page > section[id], .m3-page > .m3-section[id]");
  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            reveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    sections.forEach((sec) => reveal.observe(sec));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((sec) => spy.observe(sec));
  } else {
    sections.forEach((sec) => sec.classList.add("revealed"));
  }

  // Hero & Workbench Demo Triggers
  document.getElementById("hero-fab")?.addEventListener("click", () => {
    showSnackbar("已创建新的 cerlui 组件模板");
  });

  document.getElementById("hero-apply-btn")?.addEventListener("click", () => {
    showSnackbar("已应用 cerlui 主题预设");
  });

  // Tabs Demo
  const tabCopy = {
    tokens: "遵循 cerlui 色彩角色与 4px 同心圆嵌套规范，所有组件均基于 --md-sys-color-* 表面层级。",
    motion: "采用物理弹簧动效曲线与状态层反馈，Shadow DOM 原生隔离样式。",
    a11y: "内置完整 WAI-ARIA 语义、键盘交互与 Esc 弹窗关闭，默认满足 WCAG AA 可访问性标准。",
  };

  document.getElementById("demo-tabs")?.addEventListener("change", (e) => {
    const panel = document.getElementById("m3-tab-text");
    if (panel) panel.textContent = tabCopy[e.detail.value] || "";
  });

  // Dialog & Snackbar Triggers
  const dialog = document.getElementById("m3-dialog");
  document.getElementById("btn-open-dialog")?.addEventListener("click", () => dialog?.show());
  document.getElementById("dialog-cancel")?.addEventListener("click", () => dialog?.close());
  document.getElementById("dialog-export")?.addEventListener("click", () => {
    const css = exportThemeCSS();
    navigator.clipboard?.writeText(css);
    dialog?.close();
    showSnackbar("已复制当前 cerlui CSS Tokens 到剪贴板");
  });

  document.getElementById("btn-trigger-snackbar")?.addEventListener("click", () => {
    showSnackbar("已通过 showSnackbar() 触发 cerlui 反色通知条");
  });

  // Image Radius Switcher
  const demoImage = document.getElementById("demo-image");
  const radiusLabels = {
    sm: "微小圆角 (radius='sm' · 4px)",
    md: "常规圆角 (radius='md' · 8px)",
    lg: "默认圆角 (radius='lg' · 12px)",
    xl: "容器圆角 (radius='xl' · 16px)",
  };
  document.getElementById("image-radius-picker")?.addEventListener("change", (e) => {
    if (!demoImage) return;
    const r = e.detail.value;
    demoImage.setAttribute("radius", r);
    demoImage.setAttribute("caption", `${radiusLabels[r] || r}，内置纯色调占位与渐显加载动效`);
  });

  // Data Table & Search Bar Demo
  const demoTable = document.getElementById("demo-table");
  const tableColumns = [
    { key: "tag", label: "组件标签", type: "code", sortable: true },
    { key: "category", label: "分类", sortable: true },
    { key: "radius", label: "默认圆角", sortable: true },
    { key: "motion", label: "物理动效" },
    { key: "status", label: "状态", type: "badge", sortable: true },
  ];
  const allTableRows = [
    { id: "1", tag: "<md-button>", category: "基础控件", radius: "8px", motion: "Fast Spatial 弹簧回弹", status: "稳定", statusTone: "primary" },
    { id: "2", tag: "<md-tabs>", category: "导航切换", radius: "12px / 8px", motion: "Default Spatial 滑动指示块", status: "稳定", statusTone: "secondary" },
    { id: "3", tag: "<md-table>", category: "数据展示", radius: "16px / 4px", motion: "排序箭头旋转 + 勾选弹跳", status: "稳定", statusTone: "primary" },
    { id: "4", tag: "<md-search-bar>", category: "搜索输入", radius: "12px / 8px", motion: "清除按钮弹簧弹出", status: "新增", statusTone: "tertiary" },
    { id: "5", tag: "<md-drawer>", category: "导航抽屉", radius: "16px", motion: "300ms 侧滑 + 焦点锁定", status: "新增", statusTone: "tertiary" },
    { id: "6", tag: "<md-loading-indicator>", category: "加载反馈", radius: "9999px", motion: "持续旋转 + 8 形态液态弹簧切换", status: "新增", statusTone: "tertiary" },
    { id: "7", tag: "<md-switch>", category: "选择控件", radius: "9999px", motion: "按压拉伸 + 滑块回弹", status: "稳定", statusTone: "primary" },
    { id: "8", tag: "<md-image>", category: "媒体容器", radius: "12px", motion: "Slow Spatial 缩放渐显", status: "稳定", statusTone: "secondary" },
    { id: "9", tag: "<md-dialog>", category: "浮层反馈", radius: "20px", motion: "两段式弹性缩放进出场", status: "稳定", statusTone: "primary" },
  ];

  // Liquid Morphing Loading Indicator Controls
  const demoLoaders = [
    document.getElementById("demo-loader-main"),
    ...document.querySelectorAll(".demo-loader-sync"),
  ].filter(Boolean);

  document.getElementById("loader-speed-picker")?.addEventListener("change", (e) => {
    const speed = e.detail.value;
    demoLoaders.forEach((el) => el.setAttribute("speed", speed));
  });

  document.getElementById("btn-toggle-loader")?.addEventListener("click", () => {
    const main = demoLoaders[0];
    if (!main) return;
    const willPause = !main.hasAttribute("paused");
    demoLoaders.forEach((el) => {
      if (willPause) el.setAttribute("paused", "");
      else el.removeAttribute("paused");
    });
    showSnackbar(willPause ? "已暂停液态加载动画" : "已恢复液态加载动画");
  });

  if (demoTable) {
    demoTable.data = { columns: tableColumns, rows: allTableRows };
    demoTable.addEventListener("selection-change", (e) => {
      if (e.detail.count > 0) {
        showSnackbar(`表格已选中 ${e.detail.count} 项组件`);
      }
    });
  }

  const searchBar = document.getElementById("demo-search-bar");
  const searchStatus = document.getElementById("search-status");
  if (searchBar && demoTable) {
    const applyFilter = (query) => {
      const q = String(query || "").trim().toLowerCase();
      const filtered = q
        ? allTableRows.filter(
            (r) =>
              r.tag.toLowerCase().includes(q) ||
              r.category.toLowerCase().includes(q) ||
              r.motion.toLowerCase().includes(q)
          )
        : allTableRows;
      demoTable.data = { columns: tableColumns, rows: filtered };
      if (searchStatus) {
        searchStatus.textContent = q ? `搜索 “${query}”：匹配到 ${filtered.length} 个组件` : "输入关键词可实时筛选下方表格数据，点击清除按钮或按 Esc 清空。";
      }
    };

    searchBar.addEventListener("input", (e) => applyFilter(e.detail?.value ?? ""));
    searchBar.addEventListener("search", (e) => showSnackbar(`已搜索：${e.detail?.value || "全部组件"}`));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchBar.focus();
      }
    });
  }

  // Side Drawer Triggers
  const drawerRight = document.getElementById("drawer-right");
  const drawerLeft = document.getElementById("drawer-left");
  document.getElementById("btn-open-drawer-right")?.addEventListener("click", () => drawerRight?.show());
  document.getElementById("btn-open-drawer-left")?.addEventListener("click", () => drawerLeft?.show());
  document.getElementById("drawer-right-cancel")?.addEventListener("click", () => drawerRight?.close());
  document.getElementById("drawer-right-save")?.addEventListener("click", () => {
    drawerRight?.close();
    showSnackbar("已保存侧边抽屉配置");
  });
  document.getElementById("drawer-left-close")?.addEventListener("click", () => drawerLeft?.close());
  ["drawer-nav-home", "drawer-nav-components", "drawer-nav-theming", "drawer-nav-frameworks"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", (e) => {
      drawerLeft?.querySelectorAll("[data-nav-item]").forEach((a) => a.removeAttribute("aria-current"));
      e.currentTarget.setAttribute("aria-current", "page");
      drawerLeft?.close();
    });
  });

  // Framework Switcher
  const fwSnippets = {
    vanilla: {
      cmd: "npm install cerlui-kit",
      code: `import "cerlui-kit/tokens.css";
import { applyTheme, applyPattern, showSnackbar } from "cerlui-kit";

applyTheme("baseline", "light");
applyPattern("concentric");
document.querySelector("md-button").addEventListener("click", () => {
  showSnackbar("原生 JS 直接调用 cerlui 组件");
});`,
    },
    react: {
      cmd: "npm install cerlui-kit",
      code: `import "cerlui-kit/tokens.css";
import { showSnackbar } from "cerlui-kit/react";

export function CerluiForm() {
  return (
    <md-card variant="filled">
      <md-text-field variant="outlined" label="Workspace" />
      <md-button variant="filled" onClick={() => showSnackbar("已保存")}>
        保存配置
      </md-button>
    </md-card>
  );
}`,
    },
    vue: {
      cmd: "npm install cerlui-kit",
      code: `// main.js
import "cerlui-kit/tokens.css";
import { CerluiPlugin } from "cerlui-kit/vue";
app.use(CerluiPlugin, { scheme: "baseline", mode: "light" });

// App.vue
<template>
  <md-card variant="tonal" textured>
    <md-switch checked @change="onToggle" />
    <md-button variant="tonal">应用 cerlui 主题</md-button>
  </md-card>
</template>`,
    },
    wc: {
      cmd: '<script type="module" src="./src/index.js"></script>',
      code: `<!-- 零构建工具，直接在 HTML 中使用 cerlui 自定义元素 -->
<md-card variant="elevated">
  <md-text-field variant="filled" label="Email"></md-text-field>
  <md-button variant="filled">Get Started</md-button>
</md-card>`,
    },
  };

  const installEl = document.getElementById("m3-install-cmd");
  const codeEl = document.getElementById("m3-fw-code");

  document.getElementById("fw-tabs")?.addEventListener("change", (e) => {
    const info = fwSnippets[e.detail.value];
    if (!info) return;
    if (installEl) installEl.textContent = info.cmd;
    if (codeEl) codeEl.textContent = info.code;
  });

  document.getElementById("btn-copy-install")?.addEventListener("click", () => {
    if (!installEl) return;
    navigator.clipboard?.writeText(installEl.textContent);
    showSnackbar("已复制安装命令");
  });

  document.getElementById("btn-copy-code")?.addEventListener("click", () => {
    if (!codeEl) return;
    navigator.clipboard?.writeText(codeEl.textContent);
    showSnackbar("已复制示例代码");
  });

  document.getElementById("demo-menu")?.addEventListener("change", (e) => showSnackbar(`已选择：${e.detail.value}`));
  document.getElementById("demo-rating")?.addEventListener("change", (e) => showSnackbar(`评分：${e.detail.value} 星`));

  applyTheme("baseline", "light");
});

  // Collapsible sidebar menu: toggle button + Ctrl/Cmd+B, persisted.
  (function initSidebar() {
    const root = document.documentElement;
    const toggle = document.getElementById("sidebar-toggle");
    try {
      if (localStorage.getItem("cerl-sidebar") === "collapsed") root.setAttribute("data-sidebar", "collapsed");
    } catch {}
    const sync = () => {
      const collapsed = root.getAttribute("data-sidebar") === "collapsed";
      toggle?.setAttribute("aria-expanded", String(!collapsed));
      toggle?.setAttribute("aria-label", collapsed ? "展开菜单" : "收起菜单");
      toggle?.setAttribute("title", collapsed ? "展开菜单 (Ctrl+B)" : "收起菜单 (Ctrl+B)");
    };
    const flip = () => {
      const collapsed = root.getAttribute("data-sidebar") === "collapsed";
      if (collapsed) root.removeAttribute("data-sidebar");
      else root.setAttribute("data-sidebar", "collapsed");
      try { localStorage.setItem("cerl-sidebar", collapsed ? "expanded" : "collapsed"); } catch {}
      sync();
    };
    toggle?.addEventListener("click", flip);
    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        flip();
      }
    });
    sync();
  })();

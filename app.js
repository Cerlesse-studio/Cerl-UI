import {
  applyTheme,
  applyPattern,
  M3_PATTERNS,
  toggleColorMode,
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
  }

  window.addEventListener("md-theme-change", (e) => {
    syncThemeIcon();
    syncRoleReadouts(e.detail.palette);
  });

  // Theme Toggle
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    toggleColorMode();
  });

  // Scheme Selector
  document.querySelectorAll("[data-scheme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-scheme]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyTheme(btn.dataset.scheme);
    });
  });

  // Global Geometric Texture Pattern Switcher
  document.getElementById("pattern-picker")?.addEventListener("change", (e) => {
    const key = applyPattern(e.detail.value);
    showSnackbar(`已切换全局纹理：${M3_PATTERNS[key]?.name || key}`);
  });

  // Navigation Rail Active State
  const railItems = document.querySelectorAll(".rail-item[data-nav]");
  railItems.forEach((item) => {
    item.addEventListener("click", () => {
      railItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });
  });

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

  // Data Table Demo
  const demoTable = document.getElementById("demo-table");
  if (demoTable) {
    demoTable.data = {
      columns: [
        { key: "tag", label: "组件标签", type: "code", sortable: true },
        { key: "category", label: "分类", sortable: true },
        { key: "radius", label: "默认圆角", sortable: true },
        { key: "motion", label: "物理动效" },
        { key: "status", label: "状态", type: "badge", sortable: true },
      ],
      rows: [
        { id: "1", tag: "<md-button>", category: "基础控件", radius: "8px", motion: "Fast Spatial 弹簧回弹", status: "稳定", statusTone: "primary" },
        { id: "2", tag: "<md-tabs>", category: "导航切换", radius: "12px / 8px", motion: "Default Spatial 滑动指示块", status: "已升级", statusTone: "secondary" },
        { id: "3", tag: "<md-table>", category: "数据展示", radius: "16px / 4px", motion: "排序箭头旋转 + 勾选弹跳", status: "新增", statusTone: "tertiary" },
        { id: "4", tag: "<md-switch>", category: "选择控件", radius: "9999px", motion: "按压拉伸 + 滑块回弹", status: "稳定", statusTone: "primary" },
        { id: "5", tag: "<md-image>", category: "媒体容器", radius: "12px", motion: "Slow Spatial 缩放渐显", status: "新增", statusTone: "tertiary" },
        { id: "6", tag: "<md-dialog>", category: "浮层反馈", radius: "20px", motion: "两段式弹性缩放进出场", status: "稳定", statusTone: "primary" },
      ],
    };

    demoTable.addEventListener("selection-change", (e) => {
      if (e.detail.count > 0) {
        showSnackbar(`表格已选中 ${e.detail.count} 项组件`);
      }
    });
  }

  // Framework Switcher
  const fwSnippets = {
    vanilla: {
      cmd: "npm install @polonium-salts/cerlui",
      code: `import "@polonium-salts/cerlui/tokens.css";
import { applyTheme, applyPattern, showSnackbar } from "@polonium-salts/cerlui";

applyTheme("baseline", "light");
applyPattern("concentric");
document.querySelector("md-button").addEventListener("click", () => {
  showSnackbar("原生 JS 直接调用 cerlui 组件");
});`,
    },
    react: {
      cmd: "npm install @polonium-salts/cerlui",
      code: `import "@polonium-salts/cerlui/tokens.css";
import { showSnackbar } from "@polonium-salts/cerlui/react";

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
      cmd: "npm install @polonium-salts/cerlui",
      code: `// main.js
import "@polonium-salts/cerlui/tokens.css";
import { CerluiPlugin } from "@polonium-salts/cerlui/vue";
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

  applyTheme("baseline", "light");
});

import {
  applyTheme,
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
    showSnackbar("已创建新的 M3 Web Component 模板");
  });

  document.getElementById("hero-apply-btn")?.addEventListener("click", () => {
    showSnackbar("已应用 Material Design 3 预设");
  });

  // Tabs Demo
  const tabCopy = {
    tokens: "严格遵循 Google Material Design 3 规范，所有组件均基于 --md-sys-color-* 表面层级与 tonal 色彩角色。",
    motion: "采用 M3 Standard 缓动曲线 (cubic-bezier(0.2, 0, 0, 1)) 与状态层反馈，Shadow DOM 原生隔离样式。",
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
    showSnackbar("已复制当前 M3 CSS Tokens 到剪贴板");
  });

  document.getElementById("btn-trigger-snackbar")?.addEventListener("click", () => {
    showSnackbar("已通过 showSnackbar() 触发 M3 反色通知条");
  });

  // Framework Switcher
  const fwSnippets = {
    vanilla: {
      cmd: "npm install @cerlesse/material-ui",
      code: `import "@cerlesse/material-ui/tokens.css";
import { applyTheme, showSnackbar } from "@cerlesse/material-ui";

applyTheme("blue", "light");
document.querySelector("md-button").addEventListener("click", () => {
  showSnackbar("原生 JS 直接调用 M3 组件");
});`,
    },
    react: {
      cmd: "npm install @cerlesse/material-ui",
      code: `import "@cerlesse/material-ui/tokens.css";
import { showSnackbar } from "@cerlesse/material-ui/react";

export function MaterialForm() {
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
      cmd: "npm install @cerlesse/material-ui",
      code: `// main.js
import "@cerlesse/material-ui/tokens.css";
import { CerlesseMaterialPlugin } from "@cerlesse/material-ui/vue";
app.use(CerlesseMaterialPlugin, { scheme: "sage", mode: "light" });

// App.vue
<template>
  <md-card variant="tonal">
    <md-switch checked @change="onToggle" />
    <md-button variant="tonal">应用 M3 主题</md-button>
  </md-card>
</template>`,
    },
    wc: {
      cmd: '<script type="module" src="./src/index.js"></script>',
      code: `<!-- 零构建工具，直接在 HTML 中使用标准自定义元素 -->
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

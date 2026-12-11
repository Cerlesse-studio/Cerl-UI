# cerlui-kit 预设主题一键使用指南

本文档提供 **cerlui-kit** 全部 **6 套内置预设主题**（浅色 + 深色）与 **5 套全局联动几何纹理** 的一键调用代码，支持原生 JS、React、Vue 3 及纯 CSS，复制即可生效。

---

## 1. 内置 6 套预设主题一览

| 主题 Key | 名称 | 浅色 Primary | 深色 Primary | 风格说明 |
| --- | --- | --- | --- | --- |
| `baseline` | M3 Baseline | `#6750A4` | `#D0BCFF` | Material Design 3 默认基准紫 |
| `blue` | Google Blue | `#0B57D0` | `#A8C7FA` | 专业冷静的钴蓝科技风 |
| `sage` | M3 Sage Green | `#386A20` | `#9CD67D` | 柔和自然的鼠尾草绿 |
| `teal` | Ocean Teal | `#006A6A` | `#80D5D4` | 清爽通透的海洋青 |
| `amber` | Amber Gold | `#7A5900` | `#F5C144` | 温暖高质感的琥珀暖黄 |
| `mono` | Monochrome | `#0D0D0D` | `#FFFFFF` | 极简高对比反相黑白（选中态强反差） |

---

## 2. 一行代码切换预设主题（通用 JS / TS）

在应用入口引入样式令牌后，调用 `applyTheme(scheme, mode)` 即可一键切换全局所有组件与纹理色彩：

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit";
import { applyTheme, applyPattern, toggleColorMode } from "cerlui-kit";

// 一键启用预设主题（第二个参数支持 "light" | "dark"，省略则保持当前深浅色）
applyTheme("mono", "light");     // 黑白浅色主题
applyTheme("mono", "dark");      // 黑白深色主题
applyTheme("amber", "light");    // 琥珀黄浅色主题
applyTheme("baseline", "light"); // 默认基准紫
applyTheme("blue", "light");     // 钴蓝
applyTheme("sage", "light");     // 鼠尾草绿
applyTheme("teal", "light");     // 海洋青

// 一键切换当前主题的浅色 / 深色模式
toggleColorMode();

// 一键切换全局几何矢量纹理（自动跟随当前主题色）
// 可选: "concentric" | "arcs" | "waves" | "diamonds" | "capsules"
applyPattern("concentric");
```

---

## 3. 开箱即用：带 `localStorage` 持久化 + 跟随系统深浅色

直接复制以下函数到项目入口（如 `main.js` / `main.tsx`），页面刷新后自动恢复用户上次选择的预设主题：

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit";
import { applyTheme, applyPattern } from "cerlui-kit";

const STORAGE_KEY = "cerlui-theme-pref";

export function initCerluiTheme(defaultScheme = "mono", defaultPattern = "concentric") {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const scheme = saved?.scheme || defaultScheme;
  const mode = saved?.mode || (systemDark ? "dark" : "light");
  const pattern = saved?.pattern || defaultPattern;

  applyTheme(scheme, mode);
  applyPattern(pattern);
}

export function switchCerluiTheme(scheme, mode) {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const next = {
    scheme: scheme || current.scheme || "mono",
    mode: mode || current.mode || document.documentElement.getAttribute("data-theme") || "light",
    pattern: current.pattern || "concentric",
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return applyTheme(next.scheme, next.mode);
}

// 启动时一键初始化
initCerluiTheme("mono");
```

---

## 4. React 一键接入示例

### 4.1 入口文件（`src/main.jsx`）

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "cerlui-kit/tokens.css";
import "cerlui-kit/react";
import { applyTheme } from "cerlui-kit/react";
import App from "./App.jsx";

// 首屏渲染前同步应用预设主题，零闪屏
applyTheme("mono", "light");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

### 4.2 现成 React 主题切换 Hook（`useCerluiTheme`）

```jsx
import { useEffect, useState } from "react";
import { applyTheme, applyPattern, toggleColorMode } from "cerlui-kit/react";

export function useCerluiTheme(initialScheme = "mono", initialMode = "light") {
  const [scheme, setScheme] = useState(initialScheme);
  const [mode, setMode] = useState(initialMode);
  const [pattern, setPattern] = useState("concentric");

  useEffect(() => {
    applyTheme(initialScheme, initialMode);
    applyPattern("concentric");
    const onChange = (e) => {
      setScheme(e.detail.scheme);
      setMode(e.detail.mode);
    };
    window.addEventListener("md-theme-change", onChange);
    return () => window.removeEventListener("md-theme-change", onChange);
  }, [initialScheme, initialMode]);

  return {
    scheme,
    mode,
    pattern,
    setScheme: (next) => applyTheme(next, mode),
    toggleMode: () => toggleColorMode(),
    setPattern: (next) => setPattern(applyPattern(next)),
  };
}
```

### 4.3 一键主题切换按钮栏（JSX）

```jsx
const PRESETS = [
  { key: "mono", label: "黑白" },
  { key: "amber", label: "琥珀黄" },
  { key: "baseline", label: "基准紫" },
  { key: "blue", label: "钴蓝" },
  { key: "sage", label: "鼠尾草绿" },
  { key: "teal", label: "海洋青" },
];

export function ThemeToolbar() {
  const { scheme, mode, setScheme, toggleMode } = useCerluiTheme("mono", "light");
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {PRESETS.map((p) => (
        <md-button
          key={p.key}
          variant={scheme === p.key ? "filled" : "tonal"}
          onClick={() => setScheme(p.key)}
        >
          {p.label}
        </md-button>
      ))}
      <md-button variant="outlined" onClick={toggleMode}>
        {mode === "dark" ? "切换浅色" : "切换深色"}
      </md-button>
    </div>
  );
}
```

---

## 5. Vue 3 一键接入示例

```js
// src/main.js
import { createApp } from "vue";
import "cerlui-kit/tokens.css";
import { CerluiPlugin, applyTheme } from "cerlui-kit/vue";
import App from "./App.vue";

// 启用琥珀黄预设主题
applyTheme("amber", "light");

createApp(App).use(CerluiPlugin).mount("#app");
```

---

## 6. 导出当前主题为纯 CSS Tokens

如果你需要在静态站点或 Tailwind / CSS 文件中直接固化某套预设主题，调用 `exportThemeCSS()` 即可一键生成完整的 CSS 变量代码块：

```js
import { applyTheme, exportThemeCSS } from "cerlui-kit";

applyTheme("amber", "light");
console.log(exportThemeCSS());
```

也可直接复制以下两套常用预设的纯 CSS 变量覆盖（放在 `cerlui-kit/tokens.css` 之后即可生效）：

<details>
<summary><b>点击展开：Monochrome 高对比黑白主题（Light &amp; Dark）纯 CSS</b></summary>

```css
:root {
  --md-sys-color-primary: #0d0d0d;
  --md-sys-color-on-primary: #ffffff;
  --md-sys-color-primary-container: #1a1a1a;
  --md-sys-color-on-primary-container: #ffffff;
  --md-sys-color-secondary: #333333;
  --md-sys-color-on-secondary: #ffffff;
  --md-sys-color-secondary-container: #222222;
  --md-sys-color-on-secondary-container: #ffffff;
  --md-sys-color-tertiary: #4a4a4a;
  --md-sys-color-on-tertiary: #ffffff;
  --md-sys-color-tertiary-container: #d4d4d4;
  --md-sys-color-on-tertiary-container: #0d0d0d;
  --md-sys-color-surface: #fafafa;
  --md-sys-color-surface-container-lowest: #ffffff;
  --md-sys-color-surface-container-low: #f4f4f4;
  --md-sys-color-surface-container: #ededed;
  --md-sys-color-surface-container-high: #e4e4e4;
  --md-sys-color-surface-container-highest: #dadada;
  --md-sys-color-on-surface: #0d0d0d;
  --md-sys-color-on-surface-variant: #4a4a4a;
  --md-sys-pattern-color: #0d0d0d;
}

[data-theme="dark"] {
  --md-sys-color-primary: #ffffff;
  --md-sys-color-on-primary: #0d0d0d;
  --md-sys-color-primary-container: #f2f2f2;
  --md-sys-color-on-primary-container: #0d0d0d;
  --md-sys-color-secondary: #d4d4d4;
  --md-sys-color-on-secondary: #0d0d0d;
  --md-sys-color-secondary-container: #ebebeb;
  --md-sys-color-on-secondary-container: #0d0d0d;
  --md-sys-color-tertiary: #a8a8a8;
  --md-sys-color-on-tertiary: #0d0d0d;
  --md-sys-color-tertiary-container: #383838;
  --md-sys-color-on-tertiary-container: #f5f5f5;
  --md-sys-color-surface: #0a0a0a;
  --md-sys-color-surface-container-lowest: #040404;
  --md-sys-color-surface-container-low: #141414;
  --md-sys-color-surface-container: #1a1a1a;
  --md-sys-color-surface-container-high: #232323;
  --md-sys-color-surface-container-highest: #2d2d2d;
  --md-sys-color-on-surface: #f5f5f5;
  --md-sys-color-on-surface-variant: #b5b5b5;
  --md-sys-pattern-color: #ffffff;
}
```

</details>

<details>
<summary><b>点击展开：Amber Gold 琥珀黄主题（Light &amp; Dark）纯 CSS</b></summary>

```css
:root {
  --md-sys-color-primary: #7a5900;
  --md-sys-color-on-primary: #ffffff;
  --md-sys-color-primary-container: #ffdea1;
  --md-sys-color-on-primary-container: #261900;
  --md-sys-color-secondary: #6c5c3f;
  --md-sys-color-on-secondary: #ffffff;
  --md-sys-color-secondary-container: #f6e0bb;
  --md-sys-color-on-secondary-container: #251a04;
  --md-sys-color-tertiary: #4b6546;
  --md-sys-color-on-tertiary: #ffffff;
  --md-sys-color-tertiary-container: #cdebc4;
  --md-sys-color-on-tertiary-container: #092008;
  --md-sys-color-surface: #fff9ee;
  --md-sys-color-surface-container-lowest: #ffffff;
  --md-sys-color-surface-container-low: #fbf3e4;
  --md-sys-color-surface-container: #f5eddc;
  --md-sys-color-surface-container-high: #efe7d6;
  --md-sys-color-surface-container-highest: #e9e1d0;
  --md-sys-color-on-surface: #201b13;
  --md-sys-color-on-surface-variant: #4e4639;
  --md-sys-pattern-color: #7a5900;
}

[data-theme="dark"] {
  --md-sys-color-primary: #f5c144;
  --md-sys-color-on-primary: #402d00;
  --md-sys-color-primary-container: #5c4300;
  --md-sys-color-on-primary-container: #ffdea1;
  --md-sys-color-secondary: #d9c4a0;
  --md-sys-color-on-secondary: #3b2e15;
  --md-sys-color-secondary-container: #53452a;
  --md-sys-color-on-secondary-container: #f6e0bb;
  --md-sys-color-tertiary: #b1cfa9;
  --md-sys-color-on-tertiary: #1e361b;
  --md-sys-color-tertiary-container: #344d30;
  --md-sys-color-on-tertiary-container: #cdebc4;
  --md-sys-color-surface: #17130b;
  --md-sys-color-surface-container-lowest: #120e07;
  --md-sys-color-surface-container-low: #201b13;
  --md-sys-color-surface-container: #241f17;
  --md-sys-color-surface-container-high: #2f2921;
  --md-sys-color-surface-container-highest: #3a342b;
  --md-sys-color-on-surface: #ece1d4;
  --md-sys-color-on-surface-variant: #d1c5b4;
  --md-sys-pattern-color: #f5c144;
}
```

</details>

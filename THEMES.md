# cerlui-kit 预设主题一键使用指南

本文档提供 **cerlui-kit** 全部 **6 套内置预设主题**（浅色 + 深色）与 **6 套全局联动几何纹理** 的一键调用代码，支持原生 JS、React、Vue 3 及纯 CSS，复制即可生效。

> 库的默认方案是 `baseline` 鸢尾星云（浅色）+ `concentric` 同心圆环纹理，
> 不调用任何 API 即呈现该外观；`mono` 银盐胶片只是可选预设，不是默认值。
> 默认样式的完整规则见 [默认样式规范](./docs/STYLE_GUIDE.md)，
> API 签名与行为细节见 [开发文档](./docs/DEVELOPMENT.md) 第 4 节。

---

## 1. 内置 6 套预设主题一览

每套方案不只是主色不同：`secondary` / `tertiary` 分属不同色相家族，并各有三枚**标志色**、专属强调色与渐变、配对纹理和一段主题故事。方案 Key 保持不变，旧代码无需修改。

| 主题 Key | 名称 | 标志色（主 / 辅 / 点缀） | 配对纹理 | 风格与适用场景 |
| --- | --- | --- | --- | --- |
| `baseline` | Iris Nebula 鸢尾星云 | 鸢尾紫 `#6750A4` · 霓虹玫红 `#D81B7A` · 星尘青 `#22B8CF` | 同心圆环 | 星云晕染的灵感感，适合创意工具、AI 产品 |
| `blue` | Cobalt Depth 深海钴蓝 | 钴蓝 `#0B57D0` · 电光青 `#00A3C7` · 信号黄 `#F5B800` | 几何半圆 | 冷静精密带一记提醒黄，适合数据平台、金融科技 |
| `sage` | Sage & Clay 苔原陶土 | 鼠尾草绿 `#386A20` · 陶土赭红 `#C75B39` · 奶油黄 `#E9C46A` | 胶囊节拍 | 植物配手作陶土，适合健康生活、有机品牌 |
| `teal` | Coral Lagoon 珊瑚礁湖 | 礁湖青 `#006A6A` · 珊瑚橙 `#FF7A59` · 沙滩金 `#F4C95D` | 波浪律动 | 清爽里带热带心跳，适合旅行、年轻消费品牌 |
| `amber` | Honey Lava 蜂蜜熔岩 | 蜂蜜金 `#D99B00` · 熔岩橙 `#FF7A00` · 浆果紫 `#8E2A5C` | 菱格星阵 | 温暖浓郁有食欲，适合餐饮、电商促销 |
| `mono` | Silver Halide 银盐胶片 | 墨黑 `#111111` · 石墨灰 `#6E6E6E` · 银盐白 `#F5F5F5` | 银盐网点 | 纯黑白银灰、容器反相，适合摄影出版、极简品牌 |

`applyTheme()` 除 M3 标准角色外，还会写入每套方案专属的强调色与渐变变量，可直接用于横幅、徽章、图表等需要“这套主题的味道”的地方：

```css
--cerl-accent        /* 标志性强调色 */
--cerl-on-accent
--cerl-accent-2      /* 第二强调色 */
--cerl-on-accent-2
--cerl-gradient-from /* 专属三色渐变 */
--cerl-gradient-via
--cerl-gradient-to
--cerl-gradient      /* 现成的 linear-gradient(...) */
```

主题故事等独特内容可通过 `getSchemeMeta(key)` 读取（名称、标语、故事、情绪词、适用场景、配对纹理、标志色），`md-theme-change` 事件的 `detail.meta` 也会携带；根元素同时会被打上 `data-scheme` 属性。演示页切换方案时会自动配对专属纹理并展示故事卡，库本身不强制切换纹理。

纹理强度由两个令牌控制：`--md-sys-pattern-opacity`（默认 `0.10`，卡片 / 抽屉头 / 对话框 / Hero 等大面积表面，淡淡可辨的底纹）与 `--md-sys-pattern-opacity-strong`（默认 `0.30`，彩色色块、图片占位、主题故事横幅等以纹理为展示主体的区域，明显可辨）。启动器式大圆角风格保留全部几何纹理；想更淡或更浓时在 `:root` 覆盖这两个值即可，无需改组件。

---

## 2. 一行代码切换预设主题（通用 JS / TS）

在应用入口引入样式令牌后，调用 `applyTheme(scheme, mode)` 即可一键切换全局所有组件与纹理色彩：

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit";
import { applyTheme, applyPattern, toggleColorMode } from "cerlui-kit";

// 一键启用预设主题（第二个参数支持 "light" | "dark"，省略则保持当前深浅色）
applyTheme("mono", "light");     // 银盐胶片浅色
applyTheme("mono", "dark");      // 银盐胶片深色
applyTheme("amber", "light");    // 蜂蜜熔岩
applyTheme("baseline", "light"); // 鸢尾星云（默认）
applyTheme("blue", "light");     // 深海钴蓝
applyTheme("sage", "light");     // 苔原陶土
applyTheme("teal", "light");     // 珊瑚礁湖

// 一键切换当前主题的浅色 / 深色模式
toggleColorMode();

// 一键切换全局几何矢量纹理（自动跟随当前主题色）
// 可选: "concentric" | "arcs" | "waves" | "diamonds" | "capsules" | "halftone"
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

export function initCerluiTheme(defaultScheme = "baseline", defaultPattern = "concentric") {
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
    scheme: scheme || current.scheme || "baseline",
    mode: mode || current.mode || document.documentElement.getAttribute("data-theme") || "light",
    pattern: current.pattern || "concentric",
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return applyTheme(next.scheme, next.mode);
}

// 启动时一键初始化（默认 baseline + concentric；想默认银盐胶片传 "mono"）
initCerluiTheme();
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
applyTheme("baseline", "light");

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

export function useCerluiTheme(initialScheme = "baseline", initialMode = "light") {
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
  { key: "baseline", label: "鸢尾星云" },
  { key: "blue", label: "深海钴蓝" },
  { key: "sage", label: "苔原陶土" },
  { key: "teal", label: "珊瑚礁湖" },
  { key: "amber", label: "蜂蜜熔岩" },
  { key: "mono", label: "银盐胶片" },
];

export function ThemeToolbar() {
  const { scheme, mode, setScheme, toggleMode } = useCerluiTheme();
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

// 启用蜂蜜熔岩预设主题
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
<summary><b>点击展开：Silver Halide 银盐胶片主题（Light &amp; Dark）纯 CSS</b></summary>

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
  --md-sys-pattern-color: #111111;
  --cerl-accent: #000000;
  --cerl-on-accent: #ffffff;
  --cerl-accent-2: #8a8a8a;
  --cerl-on-accent-2: #111111;
  --cerl-gradient-from: #111111;
  --cerl-gradient-via: #6e6e6e;
  --cerl-gradient-to: #d9d9d9;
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
  --cerl-accent: #ffffff;
  --cerl-on-accent: #000000;
  --cerl-accent-2: #b5b5b5;
  --cerl-on-accent-2: #111111;
  --cerl-gradient-from: #ffffff;
  --cerl-gradient-via: #9e9e9e;
  --cerl-gradient-to: #3d3d3d;
}
```

</details>

<details>
<summary><b>点击展开：Honey Lava 蜂蜜熔岩主题（Light &amp; Dark）纯 CSS</b></summary>

```css
:root {
  --md-sys-color-primary: #7a5900;
  --md-sys-color-on-primary: #ffffff;
  --md-sys-color-primary-container: #ffdea1;
  --md-sys-color-on-primary-container: #261900;
  --md-sys-color-secondary: #9a3d00;
  --md-sys-color-on-secondary: #ffffff;
  --md-sys-color-secondary-container: #ffdcc4;
  --md-sys-color-on-secondary-container: #331200;
  --md-sys-color-tertiary: #3f6b35;
  --md-sys-color-on-tertiary: #ffffff;
  --md-sys-color-tertiary-container: #cdebc4;
  --md-sys-color-on-tertiary-container: #0c2b08;
  --md-sys-color-surface: #fff9ee;
  --md-sys-color-surface-container-lowest: #ffffff;
  --md-sys-color-surface-container-low: #fbf3e4;
  --md-sys-color-surface-container: #f5eddc;
  --md-sys-color-surface-container-high: #efe7d6;
  --md-sys-color-surface-container-highest: #e9e1d0;
  --md-sys-color-on-surface: #201b13;
  --md-sys-color-on-surface-variant: #4e4639;
  --md-sys-pattern-color: #9a3d00;
  --cerl-accent: #c24e00;
  --cerl-on-accent: #ffffff;
  --cerl-accent-2: #8e2a5c;
  --cerl-on-accent-2: #ffffff;
  --cerl-gradient-from: #d99b00;
  --cerl-gradient-via: #ff7a00;
  --cerl-gradient-to: #c2185b;
}

[data-theme="dark"] {
  --md-sys-color-primary: #f5c144;
  --md-sys-color-on-primary: #402d00;
  --md-sys-color-primary-container: #5c4300;
  --md-sys-color-on-primary-container: #ffdea1;
  --md-sys-color-secondary: #ffb98a;
  --md-sys-color-on-secondary: #4a2200;
  --md-sys-color-secondary-container: #6e3408;
  --md-sys-color-on-secondary-container: #ffdcc4;
  --md-sys-color-tertiary: #a5d69a;
  --md-sys-color-on-tertiary: #1c3a16;
  --md-sys-color-tertiary-container: #2e5228;
  --md-sys-color-on-tertiary-container: #cdebc4;
  --md-sys-color-surface: #17130b;
  --md-sys-color-surface-container-lowest: #120e07;
  --md-sys-color-surface-container-low: #201b13;
  --md-sys-color-surface-container: #241f17;
  --md-sys-color-surface-container-high: #2f2921;
  --md-sys-color-surface-container-highest: #3a342b;
  --md-sys-color-on-surface: #ece1d4;
  --md-sys-color-on-surface-variant: #d1c5b4;
  --md-sys-pattern-color: #ffb98a;
  --cerl-accent: #ff9a3d;
  --cerl-on-accent: #3d1e00;
  --cerl-accent-2: #f28bbd;
  --cerl-on-accent-2: #3d0f28;
  --cerl-gradient-from: #f5c144;
  --cerl-gradient-via: #ff9a3d;
  --cerl-gradient-to: #f28bbd;
}
```

</details>

# cerlui (`cerlui-kit`)

[![npm version](https://img.shields.io/npm/v/cerlui-kit?color=6750a4&style=flat-square)](https://www.npmjs.com/package/cerlui-kit)
[![license](https://img.shields.io/npm/l/cerlui-kit?color=625b71&style=flat-square)](./package.json)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-386a20?style=flat-square)](./package.json)
[![web components](https://img.shields.io/badge/Web%20Components-Standard-006a6a?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Web_components)

**cerlui** 是一套零依赖、通用性现代化的 **Web Components UI 组件库**，基于标准自定义元素、CSS Design Tokens、物理弹簧动效体系与全局联动几何纹理构建，开箱即用支持 **原生 HTML/JS、React、Vue 3、Svelte 与 Angular**。

---

## 核心特性

- **零外部依赖 · 极致轻量**：纯原生 ES Modules + Shadow DOM 样式隔离，压缩后仅约 `23 kB`，无框架绑定。
- **4px 网格与同心圆嵌套**：严格遵循 `4px / 6px / 8px / 12px / 16px / 20px / 9999px` 圆角阶梯与 `外圆角 = 内圆角 + 内边距` 同心圆法则，所有组件表面与底层背景清晰分层。
- **物理弹簧动效体系**：内置 Spatial 弹性空间弹簧与 Effects 临界阻尼属性弹簧（含真实滑动指示块、按压拉伸回弹与三段式触控水波纹），并提供 `animateSpring()` 求解器与 `prefers-reduced-motion` 无障碍降级。
- **动态色彩与 5 套几何纹理**：支持运行时一键切换 4 套 Tonal 色彩方案（`baseline` / `blue` / `sage` / `teal`）、浅/深色模式以及 5 套自动跟随全局主题色的矢量 SVG 纹理（`concentric` / `arcs` / `waves` / `diamonds` / `capsules`）。

---

## 安装

```bash
npm install cerlui-kit
```

---

## 快速上手

### 1. 原生 HTML / Vanilla JS

```html
<script type="module">
  import "cerlui-kit/tokens.css";
  import { applyTheme, applyPattern, showSnackbar } from "cerlui-kit";

  applyTheme("baseline", "light");
  applyPattern("concentric");

  document.querySelector("#save-btn").addEventListener("click", () => {
    showSnackbar("已保存配置");
  });
</script>

<md-card variant="filled">
  <md-text-field variant="outlined" label="项目名称" value="cerlui"></md-text-field>
  <md-button id="save-btn" variant="filled">保存</md-button>
</md-card>
```

### 2. React 18 / 19

```jsx
// main.jsx
import "cerlui-kit/tokens.css";
import "cerlui-kit/react";

// App.jsx
import { useEffect, useRef, useState } from "react";
import { applyTheme, bindCustomEvents, showSnackbar } from "cerlui-kit/react";

export function ProfileCard() {
  const [name, setName] = useState("cerlui React App");
  const inputRef = useRef(null);

  useEffect(() => {
    applyTheme("baseline", "light");
    return bindCustomEvents(inputRef, {
      input: (e) => {
        const val = e?.detail?.value ?? e?.target?.value;
        if (typeof val === "string") setName(val);
      },
    });
  }, []);

  return (
    <md-card variant="filled">
      <md-text-field ref={inputRef} variant="filled" label="工作区名称" value={name} />
      <md-button variant="filled" onClick={() => showSnackbar(`已保存：${name}`)}>
        保存配置
      </md-button>
    </md-card>
  );
}
```

### 3. Vue 3

```js
// main.js
import { createApp } from "vue";
import "cerlui-kit/tokens.css";
import { CerluiPlugin } from "cerlui-kit/vue";
import App from "./App.vue";

const app = createApp(App);
app.use(CerluiPlugin, { scheme: "baseline", mode: "light", pattern: "concentric" });
app.mount("#app");
```

```html
<!-- App.vue -->
<template>
  <md-card variant="tonal" textured>
    <md-switch checked @change="onToggle" />
    <md-button variant="tonal" @click="$cerlui.toggleColorMode()">切换深浅色</md-button>
  </md-card>
</template>
```

---

## 组件清单

| 组件标签 | 主要属性 / 能力 | 默认圆角 |
| --- | --- | --- |
| `<md-button>` | `variant="filled\|tonal\|elevated\|outlined\|text"`、`size="md\|lg"`、`layout="horizontal\|vertical"`、`href` | `8px` |
| `<md-fab>` | `variant="primary\|secondary\|tertiary\|surface"`、`label`（扩展悬浮按钮） | `8px` |
| `<md-card>` | `variant="filled\|tonal\|elevated\|outlined"`、`textured`（支持指定图案名） | `16px` |
| `<md-switch>` | `checked`、`disabled`、按压横向拉伸 + 弹簧滑移 + 对勾弹入，`change` 事件 | `9999px` |
| `<md-text-field>` | `variant="filled\|outlined"`、`label`、`value`、`placeholder`、`type` | `8px` |
| `<md-chip>` | `variant="filter\|assist\|suggestion"`、`selected`，纯色调无外边框分离 | `6px` |
| `<md-segmented-button>` | 搭配 `<md-segmented-option>`，同心圆托盘 + 物理滑动指示块，`change` 事件 | `8px / 4px` |
| `<md-tabs>` | 搭配 `<md-tab>` 与 `<md-tab-panel>`，支持 `slot="icon"`、`slot="badge"`、方向键导航与弹簧滑块 | `12px / 8px` |
| `<md-slider>` | `min`、`max`、`step`、`value`、`label`，竖向推子手柄与数值徽标 | `4px` |
| `<md-dialog>` | `headline`、`.show()` / `.close()`、`Esc` 关闭，两段式弹簧缩放进出场 | `20px` |
| `<md-snackbar>` | 底部弹性弹出通知条，提供命令式 `showSnackbar(message, actionLabel, duration)` | `8px / 4px` |
| `<md-image>` | `src`、`alt`、`radius="sm\|md\|lg\|xl\|none"`、`ratio`、`fit`、`caption`，纯色调纹理占位 | `12px` |
| `<md-table>` | `selectable`、`.data = { columns, rows }`，支持列排序、全选/行多选、代码列与状态徽章 | `16px / 4px` |

---

## 主题、纹理与物理动效 API

```js
import {
  applyTheme,      // applyTheme("baseline" | "blue" | "sage" | "teal", "light" | "dark")
  toggleColorMode, // 一键切换浅色 / 深色模式
  exportThemeCSS,  // 导出当前主题的 :root CSS 变量文本
  applyPattern,    // applyPattern("concentric" | "arcs" | "waves" | "diamonds" | "capsules")
  animateSpring,   // 实时阻尼谐振弹簧求解器
  showSnackbar,    // 命令式弹出底部通知条
} from "cerlui-kit";
```

---

## 目录结构

```text
├── package.json
├── index.html                    # 原生 Web Components 演示网站
├── styles.css                    # 演示站布局样式
├── app.js                        # 演示站交互脚本
├── .github/workflows/
│   └── publish-npm.yml           # GitHub Actions 一键发布 npm 工作流
└── src/
    ├── index.js                  # 组件库主入口
    ├── tokens/m3-tokens.css      # 色彩、圆角、弹簧动效与 5 套几何纹理令牌
    ├── theme/theme.js            # 动态色彩与纹理引擎
    ├── utils/
    │   ├── motion.js             # 物理弹簧求解器 (M3_SPRINGS / animateSpring)
    │   └── ripple.js             # 三段式触控物理水波纹
    ├── adapters/
    │   ├── react.js              # React 18/19 适配工具
    │   └── vue.js                # Vue 3 插件 (CerluiPlugin)
    └── components/               # 13 个标准 Web Components 组件
```

---

## 本地运行与发布

- **本地预览演示站**：在仓库根目录运行 `python3 -m http.server 4173` 后访问 `http://localhost:4173`。
- **一键发布 npm**：在 GitHub 仓库 `Settings → Secrets and variables → Actions` 配置 `NPM_TOKEN` 后，在 `Actions → Publish cerlui to npm` 中点击 **Run workflow** 即可自动校验、升版本并带 Provenance 签名发布至 npm。

## License

MIT © Cerlesse-studio

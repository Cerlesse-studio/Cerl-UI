<div align="center">

<img src="./assets/banner.svg" alt="cerlui — Universal Web Components UI" width="100%" />

<br />

<h3>一套零依赖、原生驱动全前端框架的现代化 Web Components UI 组件库</h3>
<p>物理弹簧动效 · 4px 同心圆规范 · Tonal 动态色彩 · 5 套全局联动几何矢量纹理</p>

<p>
  <a href="https://www.npmjs.com/package/cerlui-kit">
    <img src="https://img.shields.io/npm/v/cerlui-kit?color=6750a4&style=flat-square&label=npm" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/cerlui-kit">
    <img src="https://img.shields.io/npm/dm/cerlui-kit?color=006a6a&style=flat-square" alt="npm downloads" />
  </a>
  <a href="./package.json">
    <img src="https://img.shields.io/badge/gzip-~23%20kB-386a20?style=flat-square" alt="bundle size" />
  </a>
  <a href="./package.json">
    <img src="https://img.shields.io/badge/dependencies-0-625b71?style=flat-square" alt="zero dependencies" />
  </a>
  <a href="./package.json">
    <img src="https://img.shields.io/npm/l/cerlui-kit?color=7d5260&style=flat-square" alt="MIT license" />
  </a>
</p>

<p>
  <a href="#-ui-视觉预览">UI 预览</a> ·
  <a href="#-安装方式">安装方式</a> ·
  <a href="#-核心组件与-ui-演示">组件演示</a> ·
  <a href="#-框架集成">框架集成</a> ·
  <a href="#-设计系统规范">设计规范</a> ·
  <a href="#-主题纹理与动效-api">API 文档</a> ·
  <a href="./THEMES.md">预设主题指南</a>
</p>

</div>

---

## ✨ 为什么选择 cerlui？

| 维度 | cerlui (`cerlui-kit`) |
| --- | --- |
| **全框架原生通用** | 基于标准 W3C Web Components 与 Shadow DOM，零运行时框架绑定，原生兼容 **Vanilla JS / HTML、React 18–19、Vue 3、Svelte、Angular** |
| **物理弹簧动效** | 内置 Spatial（弹性空间过冲）与 Effects（临界阻尼无过冲）两套 CSS `linear()` 弹簧曲线及 JS 实时弹簧求解器 `animateSpring()` |
| **4px 同心圆规范** | 全组件遵循 `4px / 6px / 8px / 12px / 16px / 20px / 9999px` 阶梯与 `外圆角 = 内圆角 + 内边距` 同心圆法则，边缘曲线自然平行 |
| **纯色调表面分层** | 每个交互组件均使用独立 Tonal Surface 层级，与页面最底层背景形成清晰视觉区分，去除冗余外框割裂感 |
| **全局联动几何纹理** | 内置 5 套 Bauhaus 风格 SVG 矢量遮罩纹理（`concentric` / `arcs` / `waves` / `diamonds` / `capsules`），自动随全局主题色与深浅色模式实时变色 |

---

## 🎨 UI 视觉预览

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/preview-hero.png" alt="cerlui 组件库总览与动态纹理" />
      <br />
      <sub><b>原生 Web Components 演示站</b>：Tonal 表面层级、动态主题色与几何矢量纹理</sub>
    </td>
    <td align="center" width="50%">
      <img src="./assets/preview-react.png" alt="cerlui-kit × React 演示项目" />
      <br />
      <sub><b>React 19 集成演示</b>：实时状态联动、关键词搜索表格与弹簧交互</sub>
    </td>
  </tr>
</table>

---

## 📦 安装方式

### 使用包管理器安装（推荐）

```bash
# npm
npm install cerlui-kit

# pnpm
pnpm add cerlui-kit

# yarn
yarn add cerlui-kit

# bun
bun add cerlui-kit
```

### 按需引入（Tree-Shaking）

支持全量引入或仅按子路径引入单个组件与样式令牌：

```js
// 1. 全量注册所有组件
import "cerlui-kit/tokens.css";
import { applyTheme, applyPattern, showSnackbar } from "cerlui-kit";

// 2. 仅按需引入单个组件
import "cerlui-kit/tokens.css";
import "cerlui-kit/components/md-button.js";
import "cerlui-kit/components/md-table.js";
import { applyTheme } from "cerlui-kit/theme";
```

### 零构建 CDN 引入（纯 HTML）

无需 Vite / Webpack，直接在任意 HTML 页面中通过 CDN 使用：

```html
<link rel="stylesheet" href="https://unpkg.com/cerlui-kit/src/tokens/m3-tokens.css" />
<script type="module" src="https://unpkg.com/cerlui-kit/src/index.js"></script>

<md-card variant="tonal" textured>
  <md-button variant="filled">Hello cerlui</md-button>
</md-card>
```

---

## 🧩 核心组件与 UI 演示

### 1. 按钮与全包式图文按钮（`<md-button>` & `<md-fab>`）

支持 5 种纯色强调层级（`filled` / `tonal` / `elevated` / `outlined` / `text`），按压时具备微缩 + 圆角形变（`8px → 6px`）的弹簧回弹，支持 `layout="vertical"` 上下图文全包布局：

```html
<md-button variant="filled">Filled 填充</md-button>
<md-button variant="tonal">Filled Tonal</md-button>
<md-button variant="elevated">Elevated 浮起</md-button>
<md-button variant="outlined">Outlined 描边</md-button>
<md-button variant="text">Text 文本</md-button>

<!-- 全包式上下图文按钮 -->
<md-button variant="tonal" layout="vertical">
  <svg slot="icon" width="20" height="20" viewBox="0 0 24 24">...</svg>
  组件
</md-button>

<!-- 悬浮操作按钮 -->
<md-fab variant="primary" label="快速创建"></md-fab>
```

### 2. 同心圆弹簧标签页（`<md-tabs>` / `<md-tab>` / `<md-tab-panel>`）

外框 `12px` − 内边距 `4px` = 内层滑动指示块 `8px`，切换时指示块以 `default-spatial` 弹簧惯性滑移并自动联动内容面板，支持 `←` / `→` 方向键导航：

```html
<md-tabs>
  <md-tab value="tokens" active>
    Design Tokens
    <span slot="badge">3</span>
  </md-tab>
  <md-tab value="motion">物理弹簧</md-tab>
  <md-tab value="a11y">无障碍</md-tab>

  <md-tab-panel slot="panel" value="tokens" active>
    色彩角色、表面海拔层级与 4px 同心圆规范。
  </md-tab-panel>
  <md-tab-panel slot="panel" value="motion">
    Spatial 弹性空间弹簧与 Effects 临界阻尼属性弹簧。
  </md-tab-panel>
  <md-tab-panel slot="panel" value="a11y">
    完整 WAI-ARIA 语义与 prefers-reduced-motion 降级。
  </md-tab-panel>
</md-tabs>
```

### 3. 圆角图片组件（`<md-image>`）

默认 `12px` 中等容器圆角（完美契合 `16px` 卡片的同心圆嵌套），内置纯色调几何纹理占位、懒加载渐显与弹簧圆角形变：

```html
<md-image
  src="./assets/demo-artwork.jpg"
  alt="cerlui 视觉示例"
  radius="lg"
  ratio="16/9"
  caption="默认圆角 (12px)，支持 sm(4px) / md(8px) / lg(12px) / xl(16px)"
></md-image>
```

### 4. 可排序多选数据表格（`<md-table>`）

内置 XSS 安全转义、表头点击排序（弹簧旋转箭头）、全选/行多选（`4px` 圆角勾选框弹跳）、代码标签列与纯色状态徽章列：

```html
<md-table id="component-table" selectable></md-table>
<script type="module">
  const table = document.getElementById("component-table");
  table.data = {
    columns: [
      { key: "tag", label: "组件标签", type: "code", sortable: true },
      { key: "radius", label: "默认圆角", sortable: true },
      { key: "status", label: "状态", type: "badge", sortable: true },
    ],
    rows: [
      { id: "1", tag: "<md-button>", radius: "8px", status: "稳定", statusTone: "primary" },
      { id: "2", tag: "<md-table>", radius: "16px / 4px", status: "新增", statusTone: "tertiary" },
    ],
  };
  table.addEventListener("selection-change", (e) => console.log("已选数量:", e.detail.count));
</script>
```

### 5. 全部 20 个内置组件速查

| 组件标签 | 核心属性 / 插槽 / 事件 | 默认圆角 |
| --- | --- | --- |
| `<md-button>` | `variant`、`size="md\|lg"`、`layout="horizontal\|vertical"`、`href`、`disabled` | `8px` |
| `<md-fab>` | `variant="primary\|secondary\|tertiary\|surface"`、`label`、`slot="icon"` | `8px` |
| `<md-card>` | `variant="filled\|tonal\|elevated\|outlined"`、`textured[="..."]`、`interactive` | `16px` |
| `<md-switch>` | `checked`、`disabled`、按压横向拉伸 + 弹簧滑移，`change` | `9999px` |
| `<md-checkbox>` | `checked`、`indeterminate`、`disabled`、4px 微圆角 + 弹簧勾选，`change` | `4px` |
| `<md-select>` | `label`、`value`、`placeholder`、`helper`、12px 弹簧下拉菜单 + 键盘导航，`change` | `8px / 12px` |
| `<md-text-field>` | `variant="filled\|outlined"`、`label`、`value`、`helper`、`error`、`input` / `change` | `8px` |
| `<md-chip>` | `variant="filter\|assist\|suggestion"`、`selected`、`change` | `6px` |
| `<md-badge>` | `variant="primary\|secondary\|tertiary\|neutral\|error"`、`size="sm\|md"`、`dot` | `4px / 6px` |
| `<md-segmented-button>` | 搭配 `<md-segmented-option>`，物理滑动指示块，`change` | `8px / 4px` |
| `<md-tabs>` | 搭配 `<md-tab>` / `<md-tab-panel>`，`slot="icon"` / `slot="badge"`，`change` | `12px / 8px` |
| `<md-slider>` | `min`、`max`、`step`、`value`、`label`，`input` | `4px` |
| `<md-progress>` | `value`、`max`、`label`、`color`、`size="sm\|md\|lg"`、`indeterminate` | `9999px` |
| `<md-loading-indicator>` | `variant="contained\|plain"`、`size="sm\|md\|lg\|xl"`、`color`、`speed`、`label`、`paused` | `9999px` |
| `<md-dialog>` | `headline`、`.show()` / `.close()`、`Esc` 关闭、`slot="icon\|content\|actions"` | `20px` |
| `<md-snackbar>` | 反色表面通知条，命令式 `showSnackbar(msg, actionLabel, duration)` | `8px / 4px` |
| `<md-image>` | `src`、`alt`、`radius`、`ratio`、`fit`、`caption` | `12px` |
| `<md-table>` | `selectable`、`.data = { columns, rows }`、`sort` / `selection-change` | `16px / 4px` |
| `<md-search-bar>` | `placeholder`、`value`、`shortcut="⌘K"`、弹簧清除按钮，`input` / `search` / `clear` | `12px / 8px` |
| `<md-drawer>` | `placement="left\|right"`、`headline`、`.show()` / `.close()`、纹理顶栏 + 弹簧侧滑 | `20px` |

---

## ⚡ 框架集成

<details open>
<summary><b>React 18 / 19</b>（点击展开/收起）</summary>

```jsx
// main.jsx
import "cerlui-kit/tokens.css";
import "cerlui-kit/react";

// App.jsx
import { useEffect, useRef, useState } from "react";
import { applyTheme, applyPattern, bindCustomEvents, showSnackbar } from "cerlui-kit/react";

export function WorkspaceForm() {
  const [name, setName] = useState("cerlui React App");
  const inputRef = useRef(null);

  useEffect(() => {
    applyTheme("baseline", "light");
    applyPattern("concentric");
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

</details>

<details>
<summary><b>Vue 3</b>（点击展开/收起）</summary>

```js
// main.js
import { createApp } from "vue";
import "cerlui-kit/tokens.css";
import { CerluiPlugin } from "cerlui-kit/vue";
import App from "./App.vue";

const app = createApp(App);
app.use(CerluiPlugin, { scheme: "baseline", mode: "light", pattern: "waves" });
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

</details>

<details>
<summary><b>Vanilla JS / Svelte / Angular</b>（点击展开/收起）</summary>

由于 `cerlui-kit` 所有组件均为标准 W3C Custom Elements，直接在入口引入一次即可全局生效：

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit";
```

</details>

---

## 📐 设计系统规范

### 4px 网格与同心圆嵌套法则

$$\text{外圆角} = \text{内圆角} + \text{内边距 (Padding)}$$

| 层级 | CSS 令牌 | 数值 | 典型组件 |
| --- | --- | --- | --- |
| **微小元素** | `--md-sys-shape-corner-extra-small` | `4px` | 勾选框、微徽章、内嵌分段项、滑块轨道 |
| **紧凑控件** | `--md-sys-shape-corner-small` | `6px` | 筛选芯片（Chip）、按钮按压形变态 |
| **常规控件** | `--md-sys-shape-corner-medium` | `8px` | 按钮、输入框、FAB、Snackbar、导航按钮 |
| **中等容器** | `--md-sys-shape-corner-large` | `16px` | 卡片容器、数据表格（内部图片 `12px`） |
| **大型容器** | `--md-sys-shape-corner-extra-large` | `20px` | 模态弹窗（Dialog）、Hero 大横幅 |
| **胶囊/全圆** | `--md-sys-shape-corner-full` | `9999px` | 开关轨道与滑块（Switch） |

---

## 🎛 主题、纹理与动效 API

```js
import {
  M3_SCHEMES,      // 预设配色: baseline | blue | sage | teal
  M3_PATTERNS,     // 预设纹理: concentric | arcs | waves | diamonds | capsules
  M3_SPRINGS,      // 弹簧物理参数: fastSpatial | defaultSpatial | slowSpatial | fastEffects | defaultEffects
  applyTheme,      // applyTheme("teal", "dark") — 自动同步 --md-sys-pattern-color
  applyPattern,    // applyPattern("diamonds") — 全局切换几何纹理
  toggleColorMode, // 一键切换 light / dark 模式
  exportThemeCSS,  // 导出当前主题完整 :root CSS 变量
  animateSpring,   // 实时阻尼谐振弹簧动画驱动器
  showSnackbar,    // 命令式弹出底部通知条
} from "cerlui-kit";
```

---

## 🗂 项目结构

```text
├── package.json                  # npm 包配置与子路径 exports
├── index.html                    # 原生 Web Components 演示网站
├── styles.css                    # 演示站布局样式
├── app.js                        # 演示站交互逻辑
├── assets/                       # 演示配图、Banner 与 UI 预览截图
├── .github/workflows/
│   └── publish-npm.yml           # GitHub Actions 一键发布 npm 工作流
└── src/
    ├── index.js                  # 组件库主入口
    ├── tokens/m3-tokens.css      # 色彩、圆角、弹簧动效与 5 套几何纹理令牌
    ├── theme/theme.js            # 动态主题与纹理引擎
    ├── utils/
    │   ├── motion.js             # 物理弹簧求解器
    │   └── ripple.js             # 三段式触控物理水波纹
    ├── adapters/
    │   ├── react.js              # React 18/19 适配工具
    │   └── vue.js                # Vue 3 插件 (CerluiPlugin)
    └── components/               # 13 个标准 Web Components 组件
```

---

## 🚀 本地开发与发布

```bash
# 本地启动演示网站
python3 -m http.server 4173

# 校验所有组件模块语法
for f in src/*.js src/*/*.js; do node --check "$f"; done

# 预览 npm 打包内容
npm pack --dry-run
```

**一键发布到 npm**：在 GitHub 仓库 `Settings → Secrets and variables → Actions` 配置 `NPM_TOKEN` 后，进入 `Actions → Publish cerlui to npm → Run workflow`，选择版本升级方式（`patch` / `minor` / `major` / `none`）即可自动完成校验、打标并带 Provenance 签名发布。

## 📄 License

[MIT](./package.json) © Cerlesse-studio

<div align="center">

<img src="./assets/banner.svg" alt="cerlui — Universal Web Components UI" width="100%" />

<br />

<h3>一套零依赖、原生驱动全前端框架的现代化 Web Components UI 组件库</h3>
<p>29 个组件 · 物理弹簧动效 · Material 3 设计规范 · 6 套预设配色与全局联动几何矢量纹理</p>

<p>
  <a href="https://www.npmjs.com/package/cerlui-kit">
    <img src="https://img.shields.io/npm/v/cerlui-kit?color=6750a4&style=flat-square&label=npm" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/cerlui-kit">
    <img src="https://img.shields.io/npm/dm/cerlui-kit?color=006a6a&style=flat-square" alt="npm downloads" />
  </a>
  <a href="./package.json">
    <img src="https://img.shields.io/badge/gzip-~47%20kB-386a20?style=flat-square" alt="bundle size" />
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
  <a href="./THEMES.md">预设主题指南</a> ·
  <a href="./docs/STYLE_GUIDE.md">默认样式规范</a> ·
  <a href="./docs/DEVELOPMENT.md">开发文档</a>
</p>

</div>

---

## ✨ 为什么选择 cerlui？

| 维度 | cerlui (`cerlui-kit`) |
| --- | --- |
| **全框架原生通用** | 基于标准 W3C Web Components 与 Shadow DOM，零运行时框架绑定，原生兼容 **Vanilla JS / HTML、React 18–19、Vue 3、Svelte、Angular** |
| **物理弹簧动效** | 内置 Spatial（弹性空间过冲）与 Effects（临界阻尼无过冲）两套 CSS `linear()` 弹簧曲线及 JS 实时弹簧求解器 `animateSpring()`；所有按钮带非线性点击动画（按下 120ms 减速收缩、松开弹簧过冲回弹，深度由 `--md-sys-motion-press-scale` 控制，尊重 `prefers-reduced-motion`） |
| **启动器式大圆角刻度** | 全组件遵循大圆角刻度 `10 / 14 / 20 / 24 / 28 / 32 / full`：按钮 14px 圆角四边形（高 44px、lg 52px）、分段与页签胶囊形、chip 14px、卡片 20px 悬浮色调面板、FAB 与抽屉 24px、对话框 32px；近乎无描边，靠 surface-container 色调分层，选中态多为反相实心色块 |
| **启动器式表面分层** | 近黑/米白大背景上悬浮大圆角面板，以 surface-container 色调分层为主、几乎无描边线、阴影极软（仅 elevation 1–3 且只给 elevated/FAB/浮层），无彩色阴影与发光；状态层 hover 8% / pressed 12%，禁用态 38% |
| **6 套预设配色** | 鸢尾星云 / 深海钴蓝 / 苔原陶土 / 珊瑚礁湖 / 蜂蜜熔岩 / 银盐胶片，每套有专属标志色、渐变、配对纹理与主题故事（见 [THEMES.md](./THEMES.md)）；深色模式整体提亮、层级分明，六套深浅文字对比度均 ≥ 4.5:1（WCAG AA）；深浅切换支持从点击点圆形扩散的 `revealColorMode()` |
| **定制滚动条** | `<md-scrollbar>` 三线细轨道 + 跟随配色方案的渐变圆形徽章滑块，徽章显示滚动百分比，可拖拽、点轨道跳转、箭头与键盘滚动 |
| **全局联动几何纹理** | 内置 6 套 Bauhaus 风格 SVG 矢量遮罩纹理（`concentric` / `arcs` / `waves` / `diamonds` / `capsules` / `halftone`），强度可由 `--md-sys-pattern-opacity` / `--md-sys-pattern-opacity-strong` 调节，自动随全局主题色与深浅色模式实时变色 |

---

## 🎨 UI 视觉预览

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/preview-hero.png" alt="cerlui 演示站首页（浅色模式）" />
      <br />
      <sub><b>演示站首页（浅色）</b>：可收缩侧栏、顶栏搜索、Tonal 表面层级与几何矢量纹理</sub>
    </td>
    <td align="center" width="50%">
      <img src="./assets/preview-components-dark.png" alt="cerlui 核心组件实验室（深色模式）" />
      <br />
      <sub><b>核心组件实验室（深色）</b>：提亮后的深色主题、按钮/表单/标签页等真实组件</sub>
    </td>
  </tr>
</table>

---

## 📦 安装方式

### 使用包管理器安装（推荐）

```bash
# npm
npm install cerlui-kit2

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

支持 5 种纯色强调层级（`filled` / `tonal` / `elevated` / `outlined` / `text`），高 44px（lg 52px）、14px 圆角四边形、label-large 排版，支持 `layout="vertical"` 上下图文全包布局：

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

胶囊形页签托盘（surface-container 色、4px 内边距）+ 反相实心胶囊指示块，切换时指示块以 `default-spatial` 弹簧惯性滑移并自动联动内容面板，支持 `←` / `→` 方向键导航：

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

默认 `20px` 圆角（medium），内置几何纹理占位与懒加载渐显：

```html
<md-image
  src="./assets/demo-artwork.jpg"
  alt="cerlui 视觉示例"
  radius="lg"
  ratio="16/9"
  caption="默认圆角 (20px)，支持 sm(14px) / md(20px) / lg(24px) / xl(32px)"
></md-image>
```

### 4. 可排序多选数据表格（`<md-table>`）

内置 XSS 安全转义、表头点击排序（弹簧旋转箭头）、全选/行多选（18px、2px 圆角勾选框）、代码标签列与纯色状态徽章列：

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
      { id: "1", tag: "<md-button>", radius: "14px", status: "稳定", statusTone: "primary" },
      { id: "2", tag: "<md-table>", radius: "20px", status: "新增", statusTone: "tertiary" },
    ],
  };
  table.addEventListener("selection-change", (e) => console.log("已选数量:", e.detail.count));
</script>
```

### 5. 全部 29 个内置组件速查

| 组件标签 | 核心属性 / 插槽 / 事件 | 默认圆角 |
| --- | --- | --- |
| `<md-button>` | `variant`、`size="md\|lg"`、`layout="horizontal\|vertical"`、`href`、`disabled` | `14px` |
| `<md-fab>` | `variant="primary\|secondary\|tertiary\|surface"`、`label`、`slot="icon"` | `24px` |
| `<md-card>` | `variant="filled\|tonal\|elevated\|outlined"`、`textured[="..."]`、`interactive` | `20px` |
| `<md-switch>` | `checked`、`disabled`、按压横向拉伸 + 弹簧滑移，`change` | `9999px` |
| `<md-checkbox>` | `checked`、`indeterminate`、`disabled`、18px 盒 + 6px 圆角，`change` | `6px` |
| `<md-select>` | `label`、`value`、`placeholder`、`helper`、56px tonal 填充样式 + 下拉菜单键盘导航，`change` | `14px / 20px` |
| `<md-text-field>` | `variant="filled\|outlined"`、`label`、`value`、`helper`、`error`、`input` / `change` | `14px` |
| `<md-chip>` | `variant="filter\|assist\|suggestion"`、`selected`、`change` | `14px` |
| `<md-badge>` | `variant="primary\|secondary\|tertiary\|neutral\|error"`、`size="sm\|md"`、`dot` | `full` |
| `<md-segmented-button>` | 搭配 `<md-segmented-option>`，胶囊托盘 + 反相实心选中，`change` | `full` |
| `<md-tabs>` | 搭配 `<md-tab>` / `<md-tab-panel>`，`slot="icon"` / `slot="badge"`，胶囊托盘 + 反相实心指示块，`change` | `full` |
| `<md-slider>` | `min`、`max`、`step`、`value`、`label`，`input` | `4px` |
| `<md-progress>` | `value`、`max`、`label`、`color`、`size="sm\|md\|lg"`、`indeterminate` | `9999px` |
| `<md-loading-indicator>` | `variant="contained\|plain"`、`size="sm\|md\|lg\|xl"`、`color`、`speed`、`label`、`paused` | `9999px` |
| `<md-dialog>` | `headline`、`.show()` / `.close()`、`Esc` 关闭、`slot="icon\|content\|actions"` | `32px` |
| `<md-snackbar>` | 反色表面通知条，命令式 `showSnackbar(msg, actionLabel, duration)` | `20px` |
| 主题 API | `revealColorMode(mode, { x, y })` 从点击点圆形扩散切换深浅模式（View Transitions，无支持/减少动效时直接切换） | — |
| `<md-image>` | `src`、`alt`、`radius`、`ratio`、`fit`、`caption` | `20px` |
| `<md-table>` | `selectable`、`.data = { columns, rows }`、`sort` / `selection-change` | `20px / 6px` |
| `<md-search-bar>` | `placeholder`、`value`、`shortcut="⌘K"`、52px 胶囊搜索栏，`input` / `search` / `clear` | `full` |
| `<md-drawer>` | `placement="left\|right"`、`headline`、`variant="modal\|standard"`、`textured`、`.show()` / `.close()` / `.toggle()`；导航项用 `<a data-nav-item>`（56px、14px 圆角整块色块、选中 `aria-current`），分组用 `.nav-section` + `<hr>`；modal 带遮罩、焦点锁定与 Esc 关闭 | `24px` |
| `<md-icon-button>` | `variant="standard\|filled\|tonal\|outlined"`、`toggle`、`selected`、`label`，`change` | `14px` |
| `<md-avatar>` | `name`（首字头像）、`src`、`size`、`shape="circle\|square"` | `full / 28%` |
| `<md-list>` / `<md-list-item>` | `headline`、`supporting`、`clickable`、`selected`（反相实心）、`slot="leading\|trailing"` | `20px` |
| `<md-menu>` / `<md-menu-item>` | `slot="anchor"`、`value`、Esc/点外关闭，`change` | `20px / 14px` |
| `<md-tooltip>` | `text`、`position="top\|bottom\|left\|right"`，悬停/聚焦显示 | `14px` |
| `<md-rating>` | `value`、`max`、`readonly`，星星弹簧悬停，`change` | `14px` |
| `<md-skeleton>` | `variant="text\|circular\|rect"`、`width`、`height`，微光扫过 | `20px` |
| `<md-divider>` | `inset`、`vertical`、`label` | — |
| `<md-scrollbar>` | `height`、`label`、`slot="icon"`，定制滚动条：细轨道 + 渐变徽章滑块显示百分比，可拖拽/点轨道/箭头，`scroll` 事件 | `full` |

---

## ⚡ 框架集成

强兼容设计：标准 Custom Elements + **表单关联**（带 `name` 随原生
`<form>` 提交/重置/校验）+ **SSR 安全导入**（Node 里 import 不抛错）
+ **TypeScript 类型**（JSX / TagNameMap）+ 各框架适配层。
完整矩阵与示例见 [开发文档第 7 节](./docs/DEVELOPMENT.md#7-框架集成)。

<details open>
<summary><b>React 18 / 19 / Preact</b>（受控包装组件）</summary>

```jsx
import * as React from "react";
import "cerlui-kit/tokens.css";
import { createCerluiComponents } from "cerlui-kit/react";

const { CerlCard, CerlTextField, CerlSwitch, CerlButton } =
  createCerluiComponents(React);

export function WorkspaceForm() {
  const [name, setName] = React.useState("cerlui React App");
  const [on, setOn] = React.useState(true);
  return (
    <CerlCard variant="filled" textured>
      <CerlTextField label="工作区名称" value={name}
        onInput={(e) => setName(e.detail.value)} />
      <CerlSwitch checked={on} onChange={(e) => setOn(e.detail.checked)} />
      <CerlButton variant="filled">保存配置</CerlButton>
    </CerlCard>
  );
}
```

直接写 `md-*` 标签也可以（React 19 支持最好，18 用
`bindCustomEvents` 绑自定义事件）。

</details>

<details>
<summary><b>Vue 3 / Nuxt</b>（插件 + v-model 包装组件）</summary>

```js
// main.js
import { createApp } from "vue";
import * as Vue from "vue";
import "cerlui-kit/tokens.css";
import { CerluiPlugin } from "cerlui-kit/vue";
import App from "./App.vue";

createApp(App)
  .use(CerluiPlugin, { scheme: "baseline", mode: "light", vue: Vue, components: true })
  .mount("#app");
```

```vue
<template>
  <CerlCard variant="tonal" textured>
    <CerlTextField label="名称" v-model="name" />
    <CerlSwitch v-model="enabled" />
    <CerlButton variant="tonal" @click="$cerlui.toggleColorMode()">切换深浅色</CerlButton>
  </CerlCard>
</template>
```

</details>

<details>
<summary><b>Angular / Svelte / Solid / Vanilla JS</b></summary>

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit"; // 标准 Custom Elements，引入一次全局生效
```

- **Angular**：加 `CUSTOM_ELEMENTS_SCHEMA` 后直接用标签；
  `ngModel` / `formControl` 用 `cerlui-kit/angular` 的
  `CerluiControlValueAccessor` 基类包指令。
- **Svelte**：直接写标签，或用 `cerlui-kit/svelte` 的 `cerlui`
  action 同步属性与事件。
- **Solid**：直接写标签，或用 `cerlui-kit/solid` 的 directive。
- **原生表单**：控件带 `name` 即可 `new FormData(form)` 取值，
  `<md-button type="submit">` 可提交所在表单。

</details>

---

## 📐 设计系统规范

默认外观为 **baseline 鸢尾星云浅色 + concentric 同心圆环纹理**，
启动器式大圆角、无描边色调分层、反相实心选中态，几何纹理保留。
完整规范（色彩角色、形状刻度、排版、动效、组件默认样式与评审清单）
见 **[默认样式规范](./docs/STYLE_GUIDE.md)**；接入与贡献流程见
**[开发文档](./docs/DEVELOPMENT.md)**。

### 4px 网格与同心圆嵌套法则

$$\text{外圆角} = \text{内圆角} + \text{内边距 (Padding)}$$

| 层级 | CSS 令牌 | 数值 | 典型组件 |
| --- | --- | --- | --- |
| **微小元素** | `--md-sys-shape-corner-extra-small` | `10px` | 小标签、菜单内嵌项、快捷键徽标 |
| **紧凑控件** | `--md-sys-shape-corner-small` | `14px` | 按钮、Chip、输入框、图标按钮、导航项 |
| **常规容器** | `--md-sys-shape-corner-medium` | `20px` | 卡片、图片、数据表格、列表、菜单 |
| **中等容器** | `--md-sys-shape-corner-large` | `24px` | FAB、抽屉（Drawer）、悬浮面板 |
| **大型容器** | `--md-sys-shape-corner-large-increased` | `28px` | 大型容器、Hero 大横幅 |
| **特大容器** | `--md-sys-shape-corner-extra-large` | `32px` | 模态弹窗（Dialog） |
| **胶囊/全圆** | `--md-sys-shape-corner-full` | `9999px` | 搜索栏、开关轨道与滑块、头像、滚动条徽章 |

---

## 🎛 主题、纹理与动效 API

```js
import {
  M3_SCHEMES,      // 6 套独特预设: baseline 鸢尾星云 | blue 深海钴蓝 | sage 苔原陶土 | teal 珊瑚礁湖 | amber 蜂蜜熔岩 | mono 银盐胶片
  M3_PATTERNS,     // 预设纹理: concentric | arcs | waves | diamonds | capsules | halftone
  getSchemeMeta,   // 读取某套方案的独特内容: 名称 / 故事 / 标志色 / 配对纹理 / 适用场景
  M3_SPRINGS,      // 弹簧物理参数: fastSpatial | defaultSpatial | slowSpatial | fastEffects | defaultEffects
  applyTheme,      // applyTheme("teal", "dark") — 同步纹理色与专属强调色/渐变 (--cerl-accent 等)
  applyPattern,    // applyPattern("diamonds") — 全局切换几何纹理
  getColorMode,    // 读取当前 light / dark 模式
  setColorMode,    // 直接设置 light / dark 模式
  revealColorMode, // revealColorMode("dark", { x, y }) — 从点击点圆形扩散切换深浅模式
  toggleColorMode, // 一键切换 light / dark 模式
  exportThemeCSS,  // 导出当前主题完整 :root CSS 变量
  animateSpring,   // 实时阻尼谐振弹簧动画驱动器
  prefersReducedMotion, // 是否开启了系统「减少动效」
  showSnackbar,    // 命令式弹出底部通知条
} from "cerlui-kit";
```

---

## 🗂 项目结构

```text
├── package.json                  # npm 包配置与子路径 exports
├── THEMES.md                     # 6 套预设配色与纹理指南
├── docs/
│   ├── STYLE_GUIDE.md            # 默认样式规范
│   └── DEVELOPMENT.md            # 开发文档与组件 API 参考
├── src/adapters/                 # React/Vue/Angular/Svelte/Solid 适配层
├── index.html                    # 原生 Web Components 演示网站
├── styles.css                    # 演示站布局样式
├── app.js                        # 演示站交互逻辑
├── assets/                       # 演示配图、Banner 与 UI 预览截图
├── .github/workflows/
│   └── publish-npm.yml           # GitHub Actions 一键发布 npm 工作流
└── src/
    ├── index.js                  # 组件库主入口
    ├── tokens/m3-tokens.css      # 色彩、圆角、弹簧动效与 6 套几何纹理令牌
    ├── theme/theme.js            # 动态主题与纹理引擎
    ├── utils/
    │   ├── motion.js             # 物理弹簧求解器
    │   ├── ripple.js             # 三段式触控物理水波纹
    │   └── dom.js                # DOM 工具函数
    ├── adapters/
    │   ├── react.js              # React 18/19 适配工具
    │   └── vue.js                # Vue 3 插件 (CerluiPlugin)
    └── components/               # 29 个标准 Web Components 组件
```

---

## 🚀 本地开发与发布

完整流程（本地运行、新增组件、验证清单、已知限制、发布核对）
见 **[开发文档](./docs/DEVELOPMENT.md)**。

```bash
# 本地启动演示网站
python3 -m http.server 4173

# 校验所有组件模块语法
for f in src/*.js src/*/*.js; do node --check "$f"; done

# 预览 npm 打包内容
npm pack --dry-run
```

**发布到 npm**：在 GitHub 仓库 `Settings → Secrets and variables → Actions` 配置 `NPM_TOKEN` 后，有三种触发方式——推送 `v*` 标签、发布 GitHub Release，或进入 `Actions → Publish cerlui to npm → Run workflow` 手动运行并选择版本升级方式（`patch` / `minor` / `major` / `none`）；工作流会自动校验并带 Provenance 签名发布。

## 📄 License

[MIT](./package.json) © Cerlesse-studio

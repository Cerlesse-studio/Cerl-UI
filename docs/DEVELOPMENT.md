# Cerl-UI 开发文档

> 面向两类读者：把 Cerl-UI 接进自己项目的**使用者**（第 1–7 节），
> 以及维护 / 扩展本库的**贡献者**（第 8–13 节）。
> 视觉默认值与设计规则见 [默认样式规范](./STYLE_GUIDE.md)，
> 预设配色的一键用法见 [THEMES.md](../THEMES.md)。

## 1. 概览

Cerl-UI 是一套零依赖的 Web Components UI 组件库：

- **29 个组件**（含子组件共 34 个自定义元素标签），全部基于标准
  Custom Elements + Shadow DOM，无运行时框架绑定。
- **强框架兼容**：原生 JS / React 18–19 / Preact / Vue 3 / Angular /
  Svelte / Solid 均可直接使用，并附各框架适配层（受控包装组件、
  v-model、action / directive、ControlValueAccessor）与完整的
  TypeScript 类型声明（JSX IntrinsicElements、HTMLElementTagNameMap）。
- **SSR 安全**：Node / 服务端渲染环境可直接 `import` 入口与适配层，
  不抛错；主题 API 在服务端记住选择并返回色板，组件在客户端升级。
- **表单关联**：文本框、选择器、开关、复选框、滑杆、搜索栏、评分、
  分段按钮是 Form-Associated Custom Elements，带 `name` 即可随原生
  `<form>` 提交、重置与校验；`md-button type="submit|reset"` 可
  提交 / 重置所在表单。
- **6 套预设配色 × 深浅两模式 × 6 套几何纹理**，由 CSS 自定义属性
  （设计令牌）驱动，运行时可切换。
- **物理弹簧动效**：CSS `linear()` 弹簧曲线 + JS 弹簧求解器
  `animateSpring()`，尊重 `prefers-reduced-motion`。
- **无构建步骤**：源码即发布物，ES Module 直接交付。改完源码刷新
  演示站即可看效果，不需要编译。

运行环境要求：支持 Custom Elements、Shadow DOM、CSS 自定义属性与
`color-mix()` 的现代浏览器。注册是幂等的（多 bundle / 微前端 /
HMR 重复导入不抛错）；服务端导入安全（见上），Next.js / Nuxt /
Astro / Angular Universal 可直接在服务端引用入口做预渲染，
客户端水合后自动升级。

## 2. 仓库结构

```text
Cerl-UI/
├── package.json                  # npm 包配置、子路径 exports、files 白名单
├── README.md                     # 项目主页：预览、安装、组件速查
├── THEMES.md                     # 6 套预设主题与纹理一键使用指南
├── docs/
│   ├── STYLE_GUIDE.md            # 默认样式规范（设计令牌与视觉规则）
│   └── DEVELOPMENT.md            # 本文档
├── index.html                    # 仓库演示站页面
├── styles.css                    # 演示站布局样式（非库的一部分）
├── app.js                        # 演示站交互逻辑（非库的一部分）
├── assets/                       # Banner、演示配图、README 预览截图
├── .github/workflows/
│   └── publish-npm.yml           # npm 发布工作流
└── src/
    ├── index.js                  # 主入口：导出全部组件类与 API
    ├── tokens/m3-tokens.css      # 设计令牌：色彩 / 形状 / 排版 / 动效 / 纹理
    ├── theme/theme.js            # 主题引擎：6 套方案、纹理、深浅切换
    ├── utils/
    │   ├── dom.js                # 共享样式表缓存、预升级属性回放
    │   ├── motion.js             # 弹簧参数、animateSpring、减少动效检测
    │   └── ripple.js             # 水波纹与非线性按压样式 / 行为
    ├── index.d.ts                # TypeScript 类型（API / JSX / TagNameMap）
    ├── adapters/                 # 框架适配层（均附 .d.ts）
    │   ├── shared.js             # 属性/事件归一化（各适配层共用）
    │   ├── react.js              # React/Preact 受控包装组件工厂 + hook
    │   ├── vue.js                # Vue 3 插件 + v-model 包装组件工厂
    │   ├── svelte.js             # Svelte action
    │   ├── angular.js            # Angular ControlValueAccessor 基类
    │   └── solid.js              # Solid directive
    └── components/               # 29 个组件，一文件一组件（子组件同文件）
```

约定：演示站文件（`index.html` / `styles.css` / `app.js`）不进 npm 包；
库代码只在 `src/` 下；文档改动与源码改动同批提交。

## 3. 安装与引入

### 3.1 包管理器

```bash
npm install cerlui-kit2
```

> 包名说明：仓库 `package.json` 当前的 `name` 是 `cerlui-kit`，
> 而 npm 上已发布并在 README 安装命令里推荐的是 `cerlui-kit2`。
> 下文代码示例沿用仓库内的导入路径写法 `cerlui-kit/...`；
> 若你安装的是 `cerlui-kit2`，把示例中的包名整体替换为
> `cerlui-kit2` 即可，子路径结构一致。维护者发布前必须先核对
> 包名与版本（见 12.3），不要凭记忆发布。

### 3.2 全量引入

```js
import "cerlui-kit/tokens.css"; // 1. 先引入令牌（必须，否则组件只有兜底色）
import "cerlui-kit";            // 2. 注册全部 29 个组件
import { applyTheme, applyPattern } from "cerlui-kit";

applyTheme("baseline", "light"); // 默认方案；不调用也呈现默认外观
applyPattern("concentric");
```

顺序要求：令牌 CSS 在任何组件渲染前生效。把主题初始化放在应用入口
同步执行，可避免首屏闪烁（FOUC）；令牌 CSS 内置了未升级元素的
`display` 兜底，但代替不了正确的引入顺序。

### 3.3 按需引入

子路径 exports 支持只引单个组件与主题引擎（打包器可 tree-shaking）：

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit/components/md-button.js";
import "cerlui-kit/components/md-table.js";
import { applyTheme } from "cerlui-kit/theme";
```

可用子路径：`.`（主入口）、`./tokens.css`、`./theme`、
`./components/*`、`./react`、`./vue`。

### 3.4 CDN 零构建

```html
<link rel="stylesheet" href="https://unpkg.com/cerlui-kit/src/tokens/m3-tokens.css" />
<script type="module" src="https://unpkg.com/cerlui-kit/src/index.js"></script>

<md-card variant="filled" textured>
  <md-button variant="filled">Hello cerlui</md-button>
</md-card>
```

注意 CDN 路径里是仓库内的真实文件路径（`src/...`），与包管理器
子路径（`tokens.css`）不同，不要混写。

## 4. 主题与纹理 API

全部从主入口导出（React / Vue 适配层也转发了其中大部分）：

| API | 签名 | 说明 |
| --- | --- | --- |
| `M3_SCHEMES` | 对象 | 6 套方案的完整数据（名称、故事、标志色、浅 / 深色值） |
| `M3_PATTERNS` | 对象 | 6 套纹理的 `{ name, cssVar }` |
| `applyTheme(scheme?, mode?, target?)` | 返回当前色板对象 | 应用方案与深浅模式；省略参数保持当前方案 / 模式；非法 scheme 回退 `baseline`，非 `"dark"` 一律按浅色 |
| `applyPattern(pattern?, target?)` | 返回生效的纹理 key | 切换全局纹理；非法值回退 `concentric` |
| `getSchemeMeta(scheme?)` | 返回 `{ key, name, tagline, story, mood, useCase, pattern, signature }` | 读取方案的独特内容；省略参数取当前方案 |
| `getColorMode(target?)` | 返回 `"light" \| "dark"` | 读根元素 `data-theme` |
| `setColorMode(mode, target?)` | 同 `applyTheme` | 只切深浅、保持方案 |
| `toggleColorMode(target?)` | 同 `applyTheme` | 深浅互切 |
| `revealColorMode(mode, { x, y, duration?, target? })` | 返回 View Transition 或色板 | 从 `(x, y)` 圆形扩散切换（默认 620ms）；不支持 / 减少动效 / 未给坐标时直接切换 |
| `exportThemeCSS(scheme?, mode?)` | 返回 `:root { ... }` 字符串 | 导出某方案某模式的全部颜色令牌，供静态固化 |

行为细节（写代码前先知道）：

- `applyTheme()` 把色值写到目标元素的**行内样式**，并设置
  `data-theme`（light/dark）与 `data-scheme`（方案 key）属性。
  因此样式表里 `:root` 的同名颜色覆盖会被它压住——自定义配色
  二选一：要么全程纯 CSS 覆盖、不用 `applyTheme()`，要么在
  `applyTheme()` 之后用 JS 写行内样式。
- `applyTheme()` **不切换纹理**。要配对切换用
  `applyPattern(getSchemeMeta(key).pattern)`。
- 切换会派发全局事件（监听 `window`）：
  `md-theme-change`，`detail = { scheme, mode, palette, pattern, meta }`；
  `md-pattern-change`，`detail = { pattern }`。
- 持久化（localStorage）与跟随系统深浅色由应用层负责，
  现成写法见 [THEMES.md](../THEMES.md) 第 3 节；把默认方案写成
  `baseline`、默认纹理写成 `concentric`，与库默认值一致。
- `target` 参数可把主题应用到子树根元素而非整个文档；
  但全局事件仍派发在 `window` 上，多主题子树场景需自行甄别。

## 5. 动效与通知 API

| API | 说明 |
| --- | --- |
| `M3_SPRINGS` | 五组弹簧参数：`fastSpatial` / `defaultSpatial` / `slowSpatial`（带过冲）、`fastEffects` / `defaultEffects`（临界阻尼），每组 `{ stiffness, damping, mass }` |
| `animateSpring({ from, to, velocity?, stiffness?, damping?, mass?, precision?, onUpdate, onComplete? })` | 阻尼谐振弹簧动画；返回取消函数；减少动效时直接跳终值并回调 |
| `prefersReducedMotion()` | 是否开启系统「减少动效」 |
| `showSnackbar(message, actionLabel = "知道了", duration = 3200)` | 命令式底部通知；复用页面已有的 `<md-snackbar>`，没有则创建单例并挂到 `body` |

```js
import { animateSpring, M3_SPRINGS, showSnackbar } from "cerlui-kit";

const cancel = animateSpring({
  from: 0,
  to: 100,
  ...M3_SPRINGS.defaultSpatial,
  onUpdate: (v) => { el.style.transform = `translateX(${v}px)`; },
  onComplete: () => showSnackbar("动画完成"),
});
// 需要中断时：cancel();
```

## 6. 组件 API 参考

通用约定：

- 布尔属性以**有无**判断（`checked`、`disabled`、`selected` 等），
  写 `checked="false"` 仍然是选中；要用 JS 属性或增删属性控制。
- 事件均为 `CustomEvent`，`bubbles: true, composed: true`，
  可穿透 Shadow DOM 在祖先上监听；载荷在 `event.detail`。
- 标「动态」的属性在 `observedAttributes` 内，运行时改属性即时生效；
  未标的也已补齐动态更新（divider / skeleton / tooltip / badge 等
  全部支持连接后改属性）。
- **表单关联**：`md-text-field`、`md-select`、`md-switch`、
  `md-checkbox`、`md-slider`、`md-search-bar`、`md-rating`、
  `md-segmented-button` 实现 `ElementInternals`，带 `name` 即随原生
  `<form>` 提交（开关/复选框未选中不提交，选中提交 `value` 属性或
  `on`），`required` 参与原生校验，表单 `reset()` 恢复初始值，
  `fieldset disabled` 自动传播。`md-button type="submit|reset"`
  提交 / 重置所在表单。控件同时暴露 `.form`、`.validity`、
  `.checkValidity()`、`.reportValidity()`、`.focus()`。
- 属性文本（label / headline / placeholder 等）渲染前统一转义，
  含引号与尖括号的值不会破版或注入。

| 组件 | 属性（默认值） | 属性 / 方法（JS） | 插槽 | 事件 `detail` |
| --- | --- | --- | --- | --- |
| `md-button` | 动态：`variant=filled\|tonal\|elevated\|outlined\|text`、`size=md\|lg`、`layout=horizontal\|vertical`、`href`（有则渲染为链接）、`type=button`、`disabled` | — | `icon`、默认 | 原生 `click` |
| `md-fab` | 动态：`variant=primary\|secondary\|tertiary\|surface`、`size=small\|medium\|large`、`label`（有则扩展式）、`disabled` | — | `icon`（默认加号图标） | 原生 `click` |
| `md-icon-button` | 动态：`variant=standard\|filled\|tonal\|outlined`、`selected`、`disabled`、`label`；`toggle` 使其可切换 | `.selected` | 默认（图标） | `change { selected }`（仅 toggle） |
| `md-card` | 动态：`variant=filled\|tonal\|elevated\|outlined`（tonal 为 filled 别名）、`textured[=纹理key]`、`interactive` | — | 默认 | 原生 `click`（interactive） |
| `md-chip` | 动态：`variant=filter\|assist\|suggestion`、`selected`、`disabled` | `.selected` | 默认 | `change { selected }`（仅 filter 切换） |
| `md-segmented-button` + `md-segmented-option` | 组动态：`value`、`name`、`required`；选项动态：`selected`、`disabled`、`value` | 组 `.value`、选项 `.selected` | 选项默认 | 组 `change { value }` |
| `md-tabs` + `md-tab` + `md-tab-panel` | 页签动态：`active`、`disabled`，`value`；面板动态：`active`，`value`；容器动态：`variant`（`secondary` 为次级）、`borderless`、`value` | 容器 `.value`（程序赋值不派发 change）、`selectTab(tab)` | 页签 `icon` / 默认 / `badge`；面板放容器 `panel` 槽 | 容器 `change { value }` |
| `md-text-field` | 动态：`variant=filled\|outlined`、`label`、`value`、`placeholder`、`type=text`、`helper`、`error`、`disabled`、`name`、`required`、`autocomplete` | `.value`、`.name`、`.required`、`.disabled`、`.focus()` | — | `input { value }`、`change { value }` |
| `md-select` | 动态：`label`、`value`、`placeholder=请选择`、`helper`、`disabled`、`name`、`required`；子元素 `<option value disabled>` | `.value`、`.options = [{value,label}]` | 默认（option） | `change { value, label }` |
| `md-search-bar` | 动态：`placeholder=搜索...`、`value`、`shortcut`、`disabled`、`name`、`required` | `.value`、`.focus()` | — | `input { value }`、`search { value }`（回车）、`clear` |
| `md-switch` | 动态：`checked`、`disabled`、`name`、`value=on`、`required`；`aria-label` | `.checked`、`.value`、`.focus()` | — | `change { checked }` |
| `md-checkbox` | 动态：`checked`、`indeterminate`、`disabled`、`name`、`value=on`、`required` | `.checked`、`.indeterminate`、`.value`、`.focus()` | 默认（标签文字） | `change { checked }` |
| `md-slider` | 动态：`min=0`、`max=100`、`value=50`、`step=1`、`label`、`disabled`、`name` | `.value`（数值）、`.focus()` | — | `input { value }`（数值） |
| `md-progress` | 动态：`value`、`max=100`、`label`、`color=primary\|secondary\|tertiary`、`size=sm\|md\|lg`、`variant`（`circular` 圆环）、`indeterminate` | — | — | — |
| `md-loading-indicator` | 动态：`variant=contained\|plain`、`size=sm\|md\|lg\|xl`、`color=primary\|secondary\|tertiary`、`speed=slow\|normal\|fast`、`label`、`paused` | — | — | — |
| `md-dialog` | 动态：`open`、`headline`、`textured` | `.open`、`.show()`、`.close()` | `icon`、`content`（或默认）、`actions` | `close` |
| `md-drawer` | 动态：`open`、`placement=left\|right`、`headline=导航`、`variant=modal\|standard`、`textured`；导航项用 `<a data-nav-item>`，选中加 `aria-current`，分组用 `.nav-section` + `<hr>` | `.open`、`.show()`、`.close()`、`.toggle()` | 默认、`footer` | `open`、`close` |
| `md-snackbar` | —（命令式为主） | `.show(message, actionLabel, duration)`、`.hide()`；或全局 `showSnackbar()` | — | — |
| `md-menu` + `md-menu-item` | 菜单动态：`open`；菜单项动态：`value`、`disabled` | `.show()`、`.close()`、`.toggle()` | 菜单 `anchor` + 默认；菜单项 `icon` + 默认 | 菜单 `change { value }` |
| `md-list` + `md-list-item` | 项动态：`headline`、`supporting`、`selected`、`disabled`、`clickable` | — | 项 `leading`、`trailing` | 原生 `click`（clickable） |
| `md-table` | 动态：`selectable`、`striped`、`variant=outlined\|plain\|borderless` | `.data = { columns, rows }`、`.selectedRows` | — | `sort { key, direction }`、`selection-change { selected, count }` |
| `md-image` | 动态：`src`、`alt`、`radius=sm\|md\|lg\|xl`、`ratio`（如 `16/9`）、`fit=cover`、`caption`、`width`、`height`、`loading=eager\|lazy` | — | — | — |
| `md-avatar` | 动态：`name`（取前两字）、`size=40`、`shape=circle\|square`、`src` | — | — | — |
| `md-badge` | 动态：`variant=primary\|secondary\|tertiary\|neutral\|error`、`size=sm\|md`（`small`/`large` 为别名）、`dot` | — | 默认（数字） | — |
| `md-tooltip` | 动态：`text`、`position=top\|bottom\|left\|right` | — | 默认（被提示元素） | — |
| `md-rating` | 动态：`value`、`max=5`、`readonly`、`name`、`required`、`disabled` | `.value`、`.focus()` | — | `change { value }` |
| `md-skeleton` | 动态：`variant=text\|circular\|rect`、`width=100%`、`height` | — | — | — |
| `md-divider` | 动态：`inset`、`vertical`、`label` | — | — | — |
| `md-scrollbar` | 动态：`height=320`、`label` | `.progress`（0–1）、`.scrollToProgress(p)` | 默认（滚动内容）、`icon`（替换百分比徽章） | `scroll { progress }` |

`md-table` 数据格式：`columns: [{ key, label, type?, sortable? }]`
（`type` 可为 `code` 代码标签 / `badge` 状态徽章，徽章色调读行数据
的 `${key}Tone`，取 `primary\|secondary\|tertiary`）；
`rows: [{ id, ...字段 }]`，`id` 用于多选标识。单元格内容会做
HTML 转义，传纯文本即可，不要传 HTML 字符串指望渲染。

最小完整示例：

```html
<md-card variant="filled" textured>
  <md-text-field id="name" label="名称" value="cerlui"></md-text-field>
  <md-switch id="texture" checked aria-label="启用纹理"></md-switch>
  <md-button id="save" variant="filled">保存</md-button>
</md-card>
<script type="module">
  import "cerlui-kit/tokens.css";
  import "cerlui-kit";
  import { showSnackbar } from "cerlui-kit";

  document.getElementById("save").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    showSnackbar(`已保存：${name}`);
  });
</script>
```

---

## 7. 框架集成

兼容矩阵：

| 框架 | 直接用标签 | 适配层 | 双向绑定 | SSR |
| --- | --- | --- | --- | --- |
| 原生 JS / Lit / Astro | ✅ | — | `.value` + 事件 / 表单关联 | ✅ 安全导入 |
| React 18 / 19、Preact | ✅（19 原生支持好） | `cerlui-kit/react` 受控包装组件工厂 | `value` / `checked` + `onInput` / `onChange` | ✅ |
| Vue 3 / Nuxt | ✅（需 `isCustomElement`） | `cerlui-kit/vue` 插件 + 包装组件 | `v-model` | ✅ |
| Angular | ✅（需 `CUSTOM_ELEMENTS_SCHEMA`） | `cerlui-kit/angular` CVA 基类 | `ngModel` / `formControl` | ✅ |
| Svelte / SvelteKit | ✅ | `cerlui-kit/svelte` action | action 参数同步 | ✅ |
| Solid | ✅ | `cerlui-kit/solid` directive | directive 参数同步 | ✅ |

共同基础：标准 Custom Elements + 表单关联 + 属性/JS 属性双通道 +
`CustomEvent.detail` + TypeScript 类型（JSX IntrinsicElements 与
HTMLElementTagNameMap 已声明，`document.querySelector("md-switch")`
有类型）。适配层不 import 框架本身（工厂函数传入框架对象），
因此零依赖、SSR 安全、不会与宿主框架版本冲突。

### 7.1 React 18 / 19 / Preact

推荐受控包装组件（属性以 JS 值传递、事件以 DOM 监听绑定，
React 18 与 19 行为一致）：

```jsx
import * as React from "react";
import "cerlui-kit/tokens.css";
import { createCerluiComponents, createUseCerluiTheme } from "cerlui-kit/react";

const { CerlCard, CerlTextField, CerlSwitch, CerlButton } = createCerluiComponents(React);
const useCerluiTheme = createUseCerluiTheme(React);

export function WorkspaceForm() {
  const [name, setName] = React.useState("cerlui React App");
  const [on, setOn] = React.useState(true);
  const { mode, toggleMode } = useCerluiTheme();
  return (
    <CerlCard variant="filled" textured>
      <CerlTextField label="工作区名称" value={name}
        onInput={(e) => setName(e.detail.value)} />
      <CerlSwitch checked={on} onChange={(e) => setOn(e.detail.checked)} />
      <CerlButton variant="filled" onClick={toggleMode}>
        当前{mode === "dark" ? "深色" : "浅色"}，点我切换
      </CerlButton>
    </CerlCard>
  );
}
```

也可以直接写标签（React 19 支持最好）；React 18 下自定义事件用
`bindCustomEvents(ref, { input: handler })` 绑定，布尔属性用条件
展开避免 `checked="false"`。Preact：把 `preact/compat` +
`preact/hooks` 的 `{ forwardRef, useRef, useEffect, createElement: h }`
传给同一工厂即可。

### 7.2 Vue 3 / Nuxt

```js
// main.js
import { createApp } from "vue";
import * as Vue from "vue";
import "cerlui-kit/tokens.css";
import { CerluiPlugin } from "cerlui-kit/vue";
import App from "./App.vue";

createApp(App)
  .use(CerluiPlugin, {
    scheme: "baseline", mode: "light", pattern: "concentric",
    vue: Vue, components: true, // 注册 Cerl* 包装组件（v-model）
  })
  .mount("#app");
```

```vue
<template>
  <CerlCard variant="filled" textured>
    <CerlTextField label="名称" v-model="name" />
    <CerlSwitch v-model="enabled" />
    <CerlButton variant="tonal" @click="$cerlui.toggleColorMode()">切换深浅色</CerlButton>
  </CerlCard>
</template>
```

直接写 `md-*` 标签时需让编译器认自定义元素：
`vue({ template: { compilerOptions: { isCustomElement: isCerluiElement } } })`，
事件用 `@change` / `@input`，载荷在 `$event.detail`。
包装组件的 v-model 映射：开关/复选框 → `checked`，chip/图标按钮
→ `selected`，对话框/抽屉/菜单 → `open`，其余 → `value`。

### 7.3 Angular

组件/模块加 `CUSTOM_ELEMENTS_SCHEMA` 后可直接用标签与
`[value]` / `(change)` 绑定；`ngModel` / `formControl` 用
`cerlui-kit/angular` 的 `CerluiControlValueAccessor` 基类包一层
指令（完整代码见该文件头注释）。表单关联控件在普通 `<form>`
里也可直接提交。

### 7.4 Svelte / Solid

```svelte
<script>
  import "cerlui-kit/tokens.css";
  import { cerlui } from "cerlui-kit/svelte";
  let name = $state("cerlui");
</script>
<md-text-field label="名称"
  use:cerlui={{ value: name, onInput: (e) => (name = e.detail.value) }} />
```

Solid 同理用 `cerlui-kit/solid` 的 `cerlui` directive；
两者也可以不用适配层，直接写标签 + `on:change` / `onChange`。

### 7.5 SSR（Next.js / Nuxt / Astro / Angular Universal）

入口与全部适配层在 Node 里 import 不抛错：组件类在服务端是空基类
占位，`applyTheme()` / `applyPattern()` 记住选择并返回色板，
`showSnackbar()` 为 no-op，`getThemeState()` 可读当前状态。
服务端预渲染出 `md-*` 标签 + 内联 `exportThemeCSS()` 即可避免
主题闪烁；客户端导入同一入口后元素自动升级。注意令牌 CSS 仍需
在客户端样式链中引入。

### 7.6 原生表单

```html
<form id="f">
  <md-text-field name="title" label="标题" required></md-text-field>
  <md-switch name="notify" value="yes"></md-switch>
  <md-select name="scheme" required>
    <option value="baseline">鸢尾星云</option>
    <option value="mono">银盐胶片</option>
  </md-select>
  <md-button type="submit" variant="filled">提交</md-button>
  <md-button type="reset" variant="text">重置</md-button>
</form>
<script type="module">
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    console.log(Object.fromEntries(new FormData(e.target)));
  });
</script>
```

---

## 8. 本地开发

无构建、无依赖安装。克隆后：

```bash
# 启动演示站（任选其一，端口自定）
python3 -m http.server 4173
# 或
npx serve .

# 打开 http://127.0.0.1:4173/ 查看演示站
```

演示站由 `index.html` + `styles.css` + `app.js` 组成，直接引用
`src/` 源码；改组件 / 令牌 / 主题后刷新页面即生效。演示站默认
baseline 浅色 + concentric，方案切换会配对切换纹理并展示主题故事。

校验命令（提交前至少跑前两条）：

```bash
# 1. 全部 JS 模块语法检查（发布工作流同款）
for f in src/*.js src/*/*.js app.js; do node --check "$f"; done

# 2. 预览 npm 打包内容（确认 files 白名单无误）
npm pack --dry-run

# 3. 检查改动文件清单与空白错误
git status --short
git diff --check
```

仓库目前**没有自动化测试套件**；验证靠语法检查 + 演示站人工 /
无头浏览器核查 + 第 10 节清单。新增可测逻辑（主题计算、数据处理）
时优先补最小冒烟脚本并在本文登记，不要假装已有测试覆盖。

## 9. 新增 / 修改组件

### 9.1 文件与注册约定

- 一文件一组件：`src/components/md-<name>.js`，子组件与主组件同文件
  （如 `md-tabs.js` 含 `md-tab` / `md-tab-panel`）。
- 类名 `Md<Name>`，标签名 `md-<name>`；文件末尾用防重复注册写法：

  ```js
  if (!customElements.get("md-foo")) {
    customElements.define("md-foo", MdFoo);
  }
  ```

- 在 `src/index.js` 导出类；React / Vue 适配层靠主入口转发，
  一般不用改。组件计数变化时同步 README 与本文第 6 节表格。
- 文件头写一行用法注释：`<md-foo variant="a|b" disabled>` 及事件说明，
  与现有组件保持一致。

### 9.2 实现模板

优先用共享样式表（`createSheet` / `adoptStyles`，CSS 只解析一次）
+ 同步更新（`_sync()` 只改类名 / 属性，不重建 DOM），避免重渲染
丢焦点：

```js
import { createSheet, adoptStyles } from "../utils/dom.js";
import { RIPPLE_STYLES, PRESS_STYLES, attachRipple } from "../utils/ripple.js";

const FOO_SHEET = createSheet(`
  :host { display: inline-block; }
  .foo {
    border-radius: var(--md-sys-shape-corner-small, 14px);
    background: var(--md-sys-color-surface-container-high, #ece6f0);
    color: var(--md-sys-color-on-surface, #1d1b20);
  }
  .foo:focus-visible {
    outline: 2px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: 2px;
  }
  ${RIPPLE_STYLES}
  ${PRESS_STYLES}
`);

/** <md-foo variant="tonal|filled" disabled>文字</md-foo> → change 事件 detail.value */
export class MdFoo extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    adoptStyles(this.shadowRoot, FOO_SHEET);
    this._el = document.createElement("button");
    this._el.type = "button";
    this._el.appendChild(document.createElement("slot"));
    this.shadowRoot.appendChild(this._el);
    attachRipple(this._el);
    this._el.addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      this.dispatchEvent(
        new CustomEvent("change", {
          detail: { value: this.getAttribute("value") || "" },
          bubbles: true,
          composed: true,
        })
      );
    });
  }

  connectedCallback() { this._sync(); }
  attributeChangedCallback() { if (this.isConnected) this._sync(); }

  _sync() {
    const variant = this.getAttribute("variant") || "tonal";
    this._el.className = `foo md-pressable ${variant}`;
    this._el.disabled = this.hasAttribute("disabled");
  }
}

if (!customElements.get("md-foo")) {
  customElements.define("md-foo", MdFoo);
}
```

硬性要求：

1. **样式只引用令牌**（带默认方案兜底值），圆角 / 尺寸 / 状态层
   按 [样式规范](./STYLE_GUIDE.md)；按钮类控件加 `md-pressable`
   与水波纹。
2. **动态属性进 `observedAttributes`**；布尔属性提供同名 JS
   getter / setter 与属性互相同步（如 `checked` / `selected`）。
3. **不重建已聚焦的 DOM**：属性变化走 `_sync()` 改类名 / 属性；
   必须重渲染时保留并恢复焦点。事件监听只在构造 / 首次连接时
   绑一次，`connectedCallback` 里绑定必须防重复（元素移动 /
   重连不得叠加监听）。
4. **事件**：`CustomEvent` + `bubbles: true, composed: true`，
   载荷放 `detail` 且字段命名与现有组件一致（`value` / `checked` /
   `selected` / `count`）。
5. **转义**：把属性值拼进 `innerHTML` 前必须转义（参考
   `md-select` / `md-table` 的 `_escapeHtml`），或改用
   `textContent` / DOM API 赋值。标签类属性（`label` / `headline`）
   同样适用——含引号的值不得能注入新属性。
6. **无障碍**：正确的 `role` 与 `aria-*`（`aria-checked` /
   `aria-pressed` / `aria-selected` / `aria-expanded` 随状态同步），
   纯图标控件有 `label`，键盘路径完整，禁用态不可聚焦，
   焦点环可见。
7. **减少动效**：自带动画必须处理 `prefers-reduced-motion`
   （CSS 媒体查询或 `prefersReducedMotion()`）。
8. **清理**：`disconnectedCallback` 移除挂在 `document` / `window`
   上的监听、观察器与定时器；浮层组件处理 Esc 与点外关闭。
9. **预升级属性**：支持 JS 属性传复杂数据的组件（如 `data` /
   `options`），在 `connectedCallback` 里用 `upgradeProperty()`
   回放升级前赋的值。

### 9.3 新增主题方案 / 纹理 / 令牌

- **方案**：在 `theme.js` 的 `M3_SCHEMES` 加完整条目（浅 / 深
  角色值与现有方案字段一一对应 + 标志色 / 故事 / 配对纹理），
  同步 THEMES.md、样式规范第 4 节、演示站方案按钮；核对
  对比度（样式规范 3.5）。方案 key 发布后不得改名。
- **纹理**：在 `m3-tokens.css` 加 `--md-sys-pattern-<key>`
  （黑色 SVG 遮罩、描边 2.5–2.6px、平铺无接缝），在
  `M3_PATTERNS` 登记，同步样式规范第 5 节与演示站。
  纹理系统整体不得删除（品牌特征）。
- **令牌**：先加进 `m3-tokens.css` 并在样式规范登记用途与默认值，
  再在组件引用；深色有差异的令牌同时写 `[data-theme="dark"]` 覆盖。

## 10. 验证清单

改动合入前逐项过（无自动化测试时靠这份清单兜底）：

- [ ] `node --check` 全部模块通过；`npm pack --dry-run` 内容正确
- [ ] 演示站打开无控制台错误，新 / 改组件在演示站有展示卡
- [ ] 六套方案 × 深浅两模式逐一切换看过，无糊字、无层级消失
- [ ] 键盘走通：Tab 顺序、方向键、Enter / 空格、Esc 关闭浮层
- [ ] 焦点不丢：点击切换类控件（开关、chip、评分、图标按钮）后
      焦点仍在控件上
- [ ] 元素移动 / 重连后事件不重复触发（菜单、选择器、抽屉重点查）
- [ ] 含引号 / 尖括号的属性值不注入、不破版（label、headline、数据表）
- [ ] 移动宽度（≤768px）无横向溢出；触控目标不贴挤
- [ ] `prefers-reduced-motion` 下无过冲动画
- [ ] 文档同步：README 速查、本文 API 表、样式规范、THEMES.md
      按改动范围更新；默认值变更在提交信息里明说

## 11. 已知限制

以下为当前源码的真实状态，使用与贡献时按此预期：

1. **主题 API 是全局单例状态**：当前方案 / 纹理 / 模式记在模块变量
   里，多个独立应用实例同页共存时会互相影响；`target` 参数只能
   隔离样式落点，隔离不了状态与全局事件。
2. **SSR 只保证不抛错与可预渲染标签**：Shadow DOM 内容在服务端不
   生成，首屏是未升级的自定义元素（令牌 CSS 有预升级占位样式），
   客户端导入后升级。需要零闪烁时在服务端内联 `exportThemeCSS()`。
3. **表单校验消息**为内置中文文案，可用 `error` 属性（文本框）或
   自行监听 `invalid` 事件覆盖；`setCustomValidity` 式 API 未暴露。
4. **`::part` 只覆盖主要表面**（button / card / control / panel /
   bar / track / box / chip / fab / tray / group / drawer / dialog），
   深层部件仍只能走令牌与 variant（见样式规范第 14 节）。

此前版本的限制（属性非动态、重渲染丢焦点、菜单重连重复触发、
禁用项可聚焦、属性插值未转义、非表单关联、无 TS 类型）已在
兼容层批次中修复，回归项见第 10 节清单。

## 12. 版本与发布

### 12.1 兼容性规则

以下视为公开 API，破坏性修改需升主版本并在 README 明说：
组件标签名、属性名与枚举值、事件名与 `detail` 字段、令牌名、
方案 / 纹理 key、子路径 exports。新增组件 / variant / 令牌 /
方案为次版本；纯视觉微调与缺陷修复为修订版，但**默认值变化**
（默认方案、默认圆角、默认纹理强度等）要在发布说明里单独列出。

### 12.2 发布流程

GitHub Actions 工作流 `.github/workflows/publish-npm.yml` 三种触发：

- 推送 `v*` 标签；
- 发布 GitHub Release；
- 手动 `Actions → Publish cerlui to npm → Run workflow`，
  可选自定义包名、版本升级方式（`none/patch/minor/major`）
  与 dist-tag（默认 `latest`）。

工作流步骤：校验 `NPM_TOKEN` secret → （可选）改包名 →
全部模块 `node --check` → （可选）升版本并推回 → `npm pack
--dry-run` → `npm publish --access public`（公开仓库带
Provenance 签名，失败自动降级为普通发布）。前置条件：仓库
`Settings → Secrets and variables → Actions` 配置 `NPM_TOKEN`。

### 12.3 发布前核对（必做）

1. **包名**：确认本次要发布的包名与 `package.json` 的 `name`
   一致。当前仓库内是 `cerlui-kit`、npm 已发布与 README 安装
   命令是 `cerlui-kit2`，两者不一致——发布前先决定以哪个为准，
   并同步 `package.json`、README 徽章与安装命令、本文 3.1。
   不要在没核对的情况下直接打标签发布。
2. **版本**：`package.json` 的 `version` 未被已发布版本占用；
   用工作流升版本时确认它推回的提交与标签符合预期。
3. **打包内容**：`npm pack --dry-run` 核对 `files` 白名单
   （`src`、`docs`、`README.md`、`THEMES.md`），演示站与
   assets 不应进包。
4. **文档**：README 组件计数与速查、本文 API 表、样式规范
   与本次发布内容一致；默认值变化已写进发布说明。

## 13. 常见问题

**组件没样式 / 是裸标签？**
没引入 `tokens.css`，或引入顺序在组件渲染之后。先引令牌，
再引组件；CDN 场景检查路径是 `src/tokens/m3-tokens.css`。

**改了 `:root` 颜色令牌不生效？**
调用过 `applyTheme()`，色值在根元素行内样式里压住了样式表。
见第 4 节行为细节，二选一处理。

**切换方案后纹理没跟着变？**
库本身不强制配对。`applyPattern(getSchemeMeta(key).pattern)`
手动配对，或保持当前纹理——两者都是合法用法。

**React 里 `onChange` 拿不到值？**
直接写标签时自定义事件载荷在 `event.detail`，React 18 需用
`bindCustomEvents`；或用 `createCerluiComponents(React)` 的包装
组件，`onChange` / `onInput` 直接收到带 detail 的事件。见 7.1。

**Vue 报 `md-button` 组件未解析？**
没配 `isCustomElement`。见 7.2 的 Vite 配置。

**表单提交没有组件的值？**
确认控件带了 `name`（开关/复选框未选中时按原生规则不提交）。
表单关联控件清单见第 6 节，示例见 7.6。

**深色模式下某块看不清？**
先查是不是写死了浅色值或同层叠同层（样式规范 3.2）；
再查纹理强度是否超过默认。都不是再提 issue 并附方案 / 模式 /
截图。

**想改按钮圆角 / 去掉纹理？**
局部调令牌可以（样式规范 2.2），但按钮胶囊化、去掉纹理系统
是品牌底线，库层面不接受这类改动。见样式规范第 1、14 节。

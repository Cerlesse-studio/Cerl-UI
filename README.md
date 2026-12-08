# Cerlesse Material-UI

遵循 **Google Material Design 3 (M3)** 规范打造的通用性现代化 UI 组件库，基于原生 **Web Components** 与 **CSS Design Tokens** 构建，零外部运行时依赖，天然支持原生 HTML/JS、React、Vue 3、Svelte 与 Angular。

## 核心特性

- **Google Material Design 3 规范**：内置完整的 `--md-sys-color-*` Tonal Surface 色彩角色、状态层交互（Hover 8% / Press 12%）、水波纹反馈与 M3 缓动曲线。
- **Material You 动态主题引擎**：支持运行时一键切换预设主题（Google Blue / M3 Sage Green / Terracotta Clay / Ocean Teal）、浅色/深色模式及 CSS Token 导出。
- **全框架原生兼容**：所有组件均为标准自定义元素（`<md-*>`），Shadow DOM 样式隔离，无需额外编译或运行时绑定。

## 包含组件 (`src/components/`)

| 组件标签 | 说明 |
| --- | --- |
| `<md-button>` | 5 种强调层级：`filled` / `tonal` / `elevated` / `outlined` / `text`，支持 `size="lg"` 与 `href` |
| `<md-fab>` | Floating Action Button & Extended FAB（支持 `primary` / `secondary` / `tertiary` / `surface`） |
| `<md-card>` | M3 卡片容器：`filled` / `tonal` / `elevated` / `outlined` |
| `<md-switch>` | 52×32px 标准 M3 开关，选中时滑块放大并展示对勾图标 |
| `<md-text-field>` | `filled` 与 `outlined` 两种浮动标签文本输入框 |
| `<md-chip>` | `filter` / `assist` / `suggestion` 标签芯片，选中态带对勾与 tonal 背景 |
| `<md-segmented-button>` | M3 胶囊形分段选择按钮组（搭配 `<md-segmented-option>`） |
| `<md-tabs>` | M3 Primary Tabs 导航栏（搭配 `<md-tab>`） |
| `<md-slider>` | M3 连续滑块控件 |
| `<md-dialog>` | 28px 圆角 M3 基础模态对话框，支持 `.show()` / `.close()` 与 `Esc` 关闭 |
| `<md-snackbar>` | 反色表面轻量级通知条，同时提供 `showSnackbar(message)` 命令式调用 |

## 快速使用

### 1. 原生 HTML / Vanilla JS

```html
<link rel="stylesheet" href="./src/tokens/m3-tokens.css" />
<script type="module">
  import { applyTheme, showSnackbar } from "./src/index.js";

  applyTheme("blue", "light");
  document.querySelector("#save-btn").addEventListener("click", () => {
    showSnackbar("已保存配置");
  });
</script>

<md-card variant="filled">
  <md-text-field variant="outlined" label="项目名称" value="Cerlesse"></md-text-field>
  <md-button id="save-btn" variant="filled">保存</md-button>
</md-card>
```

### 2. React / Vue 3

```js
// React
import "@cerlesse/material-ui/tokens.css";
import "@cerlesse/material-ui/react";

// Vue 3
import "@cerlesse/material-ui/tokens.css";
import { CerlesseMaterialPlugin } from "@cerlesse/material-ui/vue";
app.use(CerlesseMaterialPlugin, { scheme: "sage", mode: "light" });
```

## 目录结构

```text
├── package.json
├── index.html              # 基于真实 <md-*> 组件构建的 M3 演示网站
├── styles.css              # 演示网站页面布局样式（引入 m3-tokens.css）
├── app.js                  # 演示网站交互逻辑
└── src/
    ├── index.js            # 组件库主入口
    ├── tokens/
    │   └── m3-tokens.css   # M3 系统级 Design Tokens
    ├── theme/
    │   └── theme.js        # Material You 动态主题引擎
    ├── utils/
    │   └── ripple.js       # 水波纹动效工具
    ├── adapters/
    │   ├── react.js        # React 适配辅助
    │   └── vue.js          # Vue 3 插件
    └── components/         # 11 个标准 M3 Web Components
```

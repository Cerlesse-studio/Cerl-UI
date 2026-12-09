# cerlui

**cerlui** 是一套通用性现代化 UI 组件库，基于原生 **Web Components**、**CSS Design Tokens**、**物理弹簧动效**与**动态几何纹理系统**构建，零外部运行时依赖，天然支持原生 HTML/JS、React、Vue 3、Svelte 与 Angular。

## 核心特性

- **4px 网格与同心圆嵌套规范**：全组件统一遵循 `4px / 8px / 12px / 16px / 20px / 9999px` 阶梯与 $\text{外圆角} = \text{内圆角} + \text{内边距}$ 法则。
- **物理弹簧动效体系**：内置 Spatial 弹性空间弹簧与 Effects 临界阻尼属性弹簧，附带实时弹簧求解器 `animateSpring()` 与无障碍降级支持。
- **动态色彩与 5 套几何矢量纹理**：支持 `applyTheme()` 与 `applyPattern()` 运行时切换配色（Baseline / Blue / Sage / Teal）、深浅色模式及 5 种跟随全局主题色的 SVG 纹理。
- **全框架原生兼容**：所有组件均为标准自定义元素（`<md-*>`），Shadow DOM 样式隔离，零运行时绑定。

## 包含组件 (`src/components/`)

| 组件标签 | 说明 |
| --- | --- |
| `<md-button>` | 5 种强调层级：`filled` / `tonal` / `elevated` / `outlined` / `text`，支持 `layout="vertical"` 全包式图文 |
| `<md-fab>` | Floating Action Button & Extended FAB（支持 `primary` / `secondary` / `tertiary` / `surface`） |
| `<md-card>` | 卡片容器：`filled` / `tonal` / `elevated` / `outlined`，支持 `textured` 几何纹理属性 |
| `<md-switch>` | 胶囊形物理弹簧开关，支持按压拉伸、弹性滑移与对勾弹入 |
| `<md-text-field>` | `filled` 与 `outlined` 全框圆角文本输入框 |
| `<md-chip>` | `filter` / `assist` / `suggestion` 纯色标签芯片 |
| `<md-segmented-button>` | 同心圆托盘分段控件（搭配 `<md-segmented-option>`，带物理滑动指示块） |
| `<md-tabs>` | 同心圆纯色托盘导航栏（搭配 `<md-tab>` 与 `<md-tab-panel>`，支持图标、徽章、键盘导航与弹簧滑块） |
| `<md-slider>` | 连续滑块控件（竖向圆角推子手柄 + 数值徽标） |
| `<md-dialog>` | `20px` 圆角基础模态对话框，支持 `.show()` / `.close()` 与 `Esc` 关闭 |
| `<md-snackbar>` | 反色表面轻量级通知条，同时提供 `showSnackbar(message)` 命令式调用 |
| `<md-image>` | 默认圆角（`12px`）图片组件，支持 `radius`（`sm`/`md`/`lg`/`xl`/`none`）、`ratio` 比例、`fit` 与 `caption` 图注 |
| `<md-table>` | 数据表格组件（`16px` 纯色调容器），支持列排序、全选/行多选、代码列与状态徽章 |

## 快速使用

### 1. 原生 HTML / Vanilla JS

```html
<link rel="stylesheet" href="./src/tokens/m3-tokens.css" />
<script type="module">
  import { applyTheme, applyPattern, showSnackbar } from "@polonium-salts/cerlui";

  applyTheme("baseline", "light");
  applyPattern("concentric");
  document.querySelector("#save-btn").addEventListener("click", () => {
    showSnackbar("已保存配置");
  });
</script>

<md-card variant="filled">
  <md-text-field variant="outlined" label="项目名称" value="@polonium-salts/cerlui"></md-text-field>
  <md-button id="save-btn" variant="filled">保存</md-button>
</md-card>
```

### 2. React / Vue 3

```js
// React
import "@polonium-salts/cerlui/tokens.css";
import "@polonium-salts/cerlui/react";

// Vue 3
import "@polonium-salts/cerlui/tokens.css";
import { CerluiPlugin } from "@polonium-salts/cerlui/vue";
app.use(CerluiPlugin, { scheme: "baseline", mode: "light" });
```

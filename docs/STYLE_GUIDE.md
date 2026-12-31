# Cerl-UI 默认样式规范

> 适用范围：Cerl-UI（`cerlui-kit`）组件库、仓库演示站，以及使用本库搭建的页面。
> 本规范描述的是**当前源码的默认外观**，不是另一套可选皮肤。数值以
> [`src/tokens/m3-tokens.css`](../src/tokens/m3-tokens.css) 与
> [`src/theme/theme.js`](../src/theme/theme.js) 为准；两者冲突时，先修源码与本文，
> 不要在业务页面里用局部覆盖掩盖不一致。
>
> 配套文档：[开发文档](./DEVELOPMENT.md) · [预设主题指南](../THEMES.md) ·
> [README](../README.md)

## 0. 默认值速览

只引入令牌与组件、不调用任何主题 API 时，页面呈现的就是下表这一套默认样式：

| 项目 | 默认值 | 来源 |
| --- | --- | --- |
| 配色方案 | `baseline` 鸢尾星云（Iris Nebula） | `theme.js` 的 `activeSchemeKey`、令牌 `:root` |
| 深浅模式 | `light` 浅色；根元素加 `data-theme="dark"` 切深色 | 令牌 `:root` / `[data-theme="dark"]` |
| 几何纹理 | `concentric` 同心圆环 | `--md-sys-pattern-active` |
| 纹理强度 | 大面积 `0.10`，展示区 `0.30` | `--md-sys-pattern-opacity(-strong)` |
| 形状刻度 | `10 / 14 / 20 / 24 / 28 / 32 / full` px | `--md-sys-shape-corner-*` |
| 按钮 | 14px 圆角四边形，高 44px（`size="lg"` 为 52px），**不是胶囊** | `md-button` |
| 表面分层 | 无描边为主，靠 `surface-container-*` 色调分层 | 全部组件 |
| 选中态 | 反相实心色块（`inverse-surface` 底 + `inverse-on-surface` 字） | 列表 / 分段 / 页签 / 选择器等 |
| 输入框 | 56px 高、14px 圆角、整块 tonal 填充、无下划线 | `md-text-field` / `md-select` |
| 动效 | Spatial 弹簧带过冲，Effects 临界阻尼；按压 120ms 收缩、弹簧回弹 | `--md-sys-motion-*` |
| 字体 | 品牌字 `Google Sans / Plus Jakarta Sans / PingFang SC…`，正文 `Roboto / Inter / PingFang SC…` | `--md-sys-typescale-*-font` |

显式初始化（推荐写在应用入口，首屏前同步执行，避免闪烁）：

```js
import "cerlui-kit/tokens.css";
import "cerlui-kit";
import { applyTheme, applyPattern } from "cerlui-kit";

applyTheme("baseline", "light"); // 默认方案 + 浅色
applyPattern("concentric");      // 默认纹理
```

注意：`mono` 银盐胶片**不是**默认方案。它只是六套预设之一；任何把 `mono`
写成默认值的示例都与当前源码不符。

---

## 1. 设计原则

1. **启动器式大圆角面板**。页面是近黑 / 米白的大背景，内容以大圆角悬浮面板
   组织；面板之间靠色调层级区分，而不是描边和重阴影。
2. **无描边、色调分层**。默认不用 1px 边框划分区域。需要分隔时先升一档
   `surface-container` 层级；描边只保留给 `outlined` 变体、表格行线、
   分割线这类语义明确的位置，且用半透明的 `--md-sys-stroke-*`。
3. **按钮是圆角四边形，不是胶囊**。14px 圆角是全库的识别特征。胶囊形
   （`full`）只允许出现在：分段按钮与页签的托盘及选中块、搜索栏、开关、
   头像（圆形）、徽章、滚动条徽章、进度条轨道。
4. **选中态反相实心**。列表项、分段选项、页签、选择器选项、chip 等的选中态
   优先用反相实心色块，而不是浅色底 + 主色字。浅色下是深底白字，深色下自动
   反转为浅底深字。
5. **几何纹理是品牌特征，必须保留**。六套 Bauhaus 风格 SVG 纹理随主题色
   联动。改版、换配色、做新页面时不得去掉纹理系统；只能通过两个不透明度
   令牌调节强度。纹理是底纹，不是前景：不得压过文字与控件状态。
6. **阴影极软、不用彩色阴影与发光**。只有 elevation 1–3，且只给
   elevated 按钮 / 卡片、FAB、菜单、对话框、snackbar 等真正浮起的元素。
   平面容器用色调分层，不用阴影。
7. **动效有物理感但克制**。空间位移用带过冲的 Spatial 弹簧，颜色 / 透明度
   用无过冲的 Effects 曲线；所有动效尊重 `prefers-reduced-motion`。
8. **状态可读优先于装饰**。hover / focus / pressed / selected / disabled
   必须能一眼区分；焦点环任何情况下不得去掉。

---

## 2. 令牌体系

### 2.1 分层与命名

| 前缀 | 含义 | 定义位置 |
| --- | --- | --- |
| `--md-sys-color-*` | Material 3 色彩角色（primary / surface / outline…） | 令牌 CSS + `applyTheme()` 运行时写入 |
| `--md-sys-shape-corner-*` | 形状（圆角）刻度 | 令牌 CSS |
| `--md-sys-typescale-*` | 字体族、字号、行高 | 令牌 CSS |
| `--md-sys-motion-*` | 弹簧曲线、时长、按压参数 | 令牌 CSS |
| `--md-sys-state-*` | 状态层不透明度 | 令牌 CSS |
| `--md-sys-elevation-*` | 阴影层级 | 令牌 CSS（深色单独一套） |
| `--md-sys-pattern-*` | 六套纹理、当前纹理、纹理色与强度 | 令牌 CSS + `applyPattern()` |
| `--md-sys-stroke-*` | 半透明描边色 | 令牌 CSS |
| `--cerl-*` | Cerl-UI 专属：强调色、第二强调色、三色渐变 | 令牌 CSS 默认值 + `applyTheme()` 随方案切换 |

规则：

- 组件与业务页面**只引用令牌，不写死颜色 / 圆角 / 时长**。确需兜底时写
  `var(--md-sys-color-primary, #6750a4)` 这种带默认方案兜底值的形式。
- 新增令牌先加进 `m3-tokens.css` 并在本规范登记，再在组件里使用；
  不要在单个组件里发明 `--my-*` 私有令牌冒充系统令牌（组件内部的
  `--_xxx` 私有变量除外，且不得要求使用者设置）。
- 令牌名一旦发布即是公开 API：改名 / 删除按破坏性变更处理（见开发文档的
  版本规则）。

### 2.2 覆盖顺序

优先级从低到高：

1. `tokens.css` 的 `:root`（默认方案浅色）与 `[data-theme="dark"]`（默认方案深色）；
2. `applyTheme()` 写到根元素行内样式的方案色值（覆盖同名令牌）；
3. 业务在 `:root` 或局部容器上对令牌的覆盖（写在引入令牌之后）。

局部换肤用容器级覆盖，不要改组件内部样式：

```css
/* 只让某个区域更淡地显示纹理、按钮更圆 */
.quiet-panel {
  --md-sys-pattern-opacity: 0.05;
  --md-sys-shape-corner-small: 16px;
}
```

注意第 2 条：调用过 `applyTheme()` 后，方案色值在根元素行内样式里，
业务在样式表 `:root` 里覆盖同名颜色令牌会**被行内样式压住**。要自定义
配色，要么在 `applyTheme()` 之后用 JS 写根元素行内样式，要么干脆不调用
`applyTheme()`、只用纯 CSS 覆盖（见 [THEMES.md](../THEMES.md) 第 6 节），
二选一，不要混用。

---

## 3. 色彩

### 3.1 默认方案（baseline 鸢尾星云）角色值

浅色（`:root` 默认）：

| 角色 | 值 | 用途 |
| --- | --- | --- |
| `primary` / `on-primary` | `#6750a4` / `#ffffff` | 主按钮、关键强调、焦点环 |
| `primary-container` / `on-primary-container` | `#eaddff` / `#21005d` | tonal 按钮、FAB、选中容器 |
| `secondary` / `on-secondary` | `#a13d7c` / `#ffffff` | 次级强调 |
| `secondary-container` / `on-secondary-container` | `#ffd9ec` / `#3d0026` | 次级容器 |
| `tertiary` / `on-tertiary` | `#006a8a` / `#ffffff` | 第三强调、信息类状态 |
| `tertiary-container` / `on-tertiary-container` | `#bfe9f7` / `#001f2b` | 第三容器 |
| `error` / `on-error` | `#b3261e` / `#ffffff` | 错误、危险操作 |
| `error-container` / `on-error-container` | `#f9dedc` / `#410e0b` | 错误容器 |
| `surface` | `#fef7ff` | 页面大背景 |
| `surface-container-lowest` | `#ffffff` | 最亮的浮起面板 |
| `surface-container-low` | `#f7f2fa` | 卡片、列表底 |
| `surface-container` | `#f3edf7` | 分段 / 页签托盘、表头 |
| `surface-container-high` | `#ece6f0` | 输入框填充、菜单、tonal 按钮底 |
| `surface-container-highest` | `#e6e0e9` | 轨道、禁用底、最高层容器 |
| `on-surface` / `on-surface-variant` | `#1d1b20` / `#49454f` | 主文字 / 次级文字 |
| `outline` / `outline-variant` | `#79747e` / `#cac4d0` | 描边（克制使用） |
| `inverse-surface` / `inverse-on-surface` | `#322f35` / `#f5eff7` | 反相选中块、snackbar、tooltip |
| `inverse-primary` | `#d0bcff` | 反相表面上的主色（如 snackbar 操作字） |
| `scrim` | `rgba(0,0,0,0.48)` | 对话框 / 抽屉遮罩 |

深色（`data-theme="dark"`）同角色值：`primary #e2d6ff`、`on-primary #381e72`、
`primary-container #5b3aab`、`secondary #f7b9de`、`tertiary #90def3`、
`error #f2b8b5`、`surface #1f1b26`、`surface-container-lowest #17141e`、
`surface-container-low #29262f`、`surface-container #2e2a37`、
`surface-container-high #393642`、`surface-container-highest #45414f`、
`on-surface #ece7ee`、`on-surface-variant #e1dde5`、`outline #aca8b3`、
`outline-variant #5f5869`、`inverse-surface #e6e0e9`、
`inverse-on-surface #322f35`。完整值以令牌 CSS 为准。

深色模式的取向是**整体提亮、层级分明**：表面不是纯黑，容器逐级变亮，
主色 / 强调色比浅色更亮更饱和。新增深色值时保持这个取向，不要往
“更黑更灰”调。

### 3.2 表面层级用法

从低到高：`surface`（页面）→ `surface-container-lowest` →
`surface-container-low`（卡片 / 列表）→ `surface-container`（托盘 / 表头）→
`surface-container-high`（输入填充 / 菜单 / tonal 底）→
`surface-container-highest`（轨道 / 禁用底）。

- 相邻两层之间只差一档色调，不要跳档制造强对比，也不要同层叠同层
  （同色面板叠同色面板会糊成一片；此时内层升一档或加纹理）。
- 浅色下容器越“高”越灰紫，深色下越“高”越亮；写样式时只认角色名，
  不要按浅色观感写死“深一点 / 浅一点”的颜色。
- `surface-dim` / `surface-bright` 只在令牌里提供给业务页面做大背景
  微调，组件内部不依赖它们。

### 3.3 Cerl-UI 专属强调色与渐变

默认（baseline 浅色）：`--cerl-accent #c2186b`、`--cerl-on-accent #ffffff`、
`--cerl-accent-2 #0e9bb5`、`--cerl-on-accent-2 #002830`，
渐变 `--cerl-gradient` 为 120deg 三色
（`#6750a4 → #d81b7a → #22b8cf`）。

用法边界：

- 强调色用于“这套主题的味道”：横幅、徽章点缀、图表、评分星星、主题故事。
  **不要**拿它替代 `primary` 做主按钮 / 焦点环等功能色。
- 渐变只用于大面积品牌面（Hero、头像底、滚动条徽章、主题横幅），
  不用于小控件底色，不用于文字（可读性与对比度不可控）。
- 渐变上的文字一律白色并自查对比度；浅色渐变段（蜂蜜金、沙滩金等）
  上不要放小字。

### 3.4 状态层与语义色

| 状态 | 令牌 | 默认 |
| --- | --- | --- |
| hover | `--md-sys-state-hover-opacity` | `0.08` |
| focus | `--md-sys-state-focus-opacity` | `0.12` |
| pressed | `--md-sys-state-pressed-opacity` | `0.12` |
| disabled | `--md-sys-state-disabled-opacity` | `0.38`（整控件不透明度） |

状态层是“当前前景色以该不透明度叠在底色上”，不是换一个颜色。
错误只用 `error` 角色族；成功 / 警告没有专用角色时用 `tertiary` /
`secondary` 容器表达，不要自创绿 / 黄色值塞进组件。

### 3.5 对比度

- 正文与背景 ≥ 4.5:1（WCAG AA），大字（≥24px 或 19px 粗体）≥ 3:1。
- 六套方案的深浅文字配对在入库时已按 AA 校准；改任何方案色值后必须
  重新核对 `on-*` 与对应底色的配对，包括 `accent` 作白底文字的情形
  （blue 方案的 accent 因此压深为 `#007596`，标志色仍是电光青）。
- 纹理底纹不计入对比度，但不得让文字边缘发糊：正文区域纹理强度
  不得超过默认 `0.10`。

---

## 4. 预设配色方案

六套方案结构一致：每套有 `primary / secondary / tertiary` 三个不同色相
家族、三枚标志色、专属强调色与渐变、配对纹理和主题故事。切换方案只换
颜色与强调色，**不自动换纹理**（演示站会配对切换，库本身不强制）。

| Key | 名称 | 标志色 | 配对纹理 | 适用 |
| --- | --- | --- | --- | --- |
| `baseline`（默认） | 鸢尾星云 | 鸢尾紫 `#6750A4` · 霓虹玫红 `#D81B7A` · 星尘青 `#22B8CF` | `concentric` 同心圆环 | 创意工具、AI 产品 |
| `blue` | 深海钴蓝 | 钴蓝 `#0B57D0` · 电光青 `#00A3C7` · 信号黄 `#F5B800` | `arcs` 几何半圆 | 数据平台、金融科技 |
| `sage` | 苔原陶土 | 鼠尾草绿 `#386A20` · 陶土赭红 `#C75B39` · 奶油黄 `#E9C46A` | `capsules` 胶囊节拍 | 健康生活、有机品牌 |
| `teal` | 珊瑚礁湖 | 礁湖青 `#006A6A` · 珊瑚橙 `#FF7A59` · 沙滩金 `#F4C95D` | `waves` 波浪律动 | 旅行、年轻消费品牌 |
| `amber` | 蜂蜜熔岩 | 蜂蜜金 `#D99B00` · 熔岩橙 `#FF7A00` · 浆果紫 `#8E2A5C` | `diamonds` 菱格星阵 | 餐饮、电商促销 |
| `mono` | 银盐胶片 | 墨黑 `#111111` · 石墨灰 `#6E6E6E` · 银盐白 `#F5F5F5` | `halftone` 银盐网点 | 摄影出版、极简品牌 |

新增方案必须同时提供：浅 / 深两套完整角色值（与 `theme.js` 现有方案
字段一一对应）、三枚标志色、强调色与渐变、配对纹理、主题故事
（`name / tagline / story / mood / useCase`），并通过 3.5 的对比度核对。
只改主色的“新方案”不予入库。

---

## 5. 几何纹理

| Key | 名称 | 令牌 | 配对方案 |
| --- | --- | --- | --- |
| `concentric`（默认） | 同心圆环 | `--md-sys-pattern-concentric` | baseline |
| `arcs` | 几何半圆 | `--md-sys-pattern-arcs` | blue |
| `waves` | 波浪律动 | `--md-sys-pattern-waves` | teal |
| `diamonds` | 菱格星阵 | `--md-sys-pattern-diamonds` | amber |
| `capsules` | 胶囊节拍 | `--md-sys-pattern-capsules` | sage |
| `halftone` | 银盐网点 | `--md-sys-pattern-halftone` | mono |

实现方式：SVG data-URI 作遮罩（mask），颜色由 `--md-sys-pattern-color`
决定（随方案切换），当前纹理由 `--md-sys-pattern-active` 指向。

使用规则：

- **强度**：大面积表面（卡片、抽屉头、对话框、Hero）用
  `--md-sys-pattern-opacity`（默认 `0.10`，淡淡可辨）；以纹理为展示
  主体的区域（彩色色块、图片占位、主题横幅）用
  `--md-sys-pattern-opacity-strong`（默认 `0.30`，明显可辨）。
  调强度只改这两个令牌，不改 SVG 本身。
- **出现位置**：大容器表面、空状态、图片占位、品牌横幅。可以给
  `md-card` / `md-dialog` / `md-drawer` 加 `textured` 属性开启，
  `md-card` 还可写 `textured="waves"` 指定单卡纹理。
- **禁止位置**：小控件底色（按钮、chip、输入框）、正文段落背景、
  表格数据区、任何需要精确读数的区域。纹理不得与状态层叠加到
  分不清选中 / 禁用。
- **线条规格**：新增 / 修改纹理时，描边 2.5–2.6px、带实心块与虚线
  变体、平铺无接缝；只用黑色绘制（颜色靠遮罩注入），不得把方案色
  烧进 SVG。

业务页面自加纹理底纹的写法（与组件内部一致）：

```css
.textured-surface {
  position: relative;
  background: var(--md-sys-color-surface-container-low);
  border-radius: var(--md-sys-shape-corner-medium);
  overflow: hidden;
}
.textured-surface::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--md-sys-pattern-color);
  opacity: var(--md-sys-pattern-opacity);
  -webkit-mask-image: var(--md-sys-pattern-active);
  mask-image: var(--md-sys-pattern-active);
  pointer-events: none;
}
```

---

## 6. 形状（圆角）

### 6.1 刻度

| 令牌 | 值 | 用途 |
| --- | --- | --- |
| `--md-sys-shape-corner-none` | `0px` | 全出血区域、表格内部 |
| `--md-sys-shape-corner-extra-small` | `10px` | 小标签、菜单内嵌项、快捷键徽标、代码标签 |
| `--md-sys-shape-corner-small` | `14px` | 按钮、chip、输入框、选择器、图标按钮、导航项、tooltip、评分星底 |
| `--md-sys-shape-corner-medium` | `20px` | 卡片、图片、列表、菜单、表格、snackbar、骨架屏 |
| `--md-sys-shape-corner-large` | `24px` | FAB、抽屉、悬浮面板 |
| `--md-sys-shape-corner-large-increased` | `28px` | 大型容器、Hero 横幅 |
| `--md-sys-shape-corner-extra-large` | `32px` | 对话框、大 FAB |
| `--md-sys-shape-corner-full` | `9999px` | 分段 / 页签托盘与选中块、搜索栏、开关、头像、徽章、进度轨道 |

例外（组件内部固定值，不进刻度）：复选框盒 6px、表格勾选框 2px、
骨架屏文字条 8px、方形头像 28%、滑杆轨道 4px 圆角。这些是小尺寸
图形的视觉校正，不要推广到其他组件。

### 6.2 同心圆嵌套

嵌套容器遵循：

```
外圆角 = 内圆角 + 内边距
```

例：20px 圆角卡片内边距 8px 时，内层块圆角取 12–14px 档；
胶囊托盘内边距 4px，选中块仍是胶囊（full），靠内边距形成同心感。
嵌套超过两层时逐层递减，不要每层都用 20px。

### 6.3 禁止事项

- 不把按钮、chip、输入框、导航项改成胶囊或直角。
- 不自创刻度外圆角（如 12px、16px、18px）用在新组件上；先看刻度里
  有没有对应档位，实在没有再讨论加令牌。
- 不用 `border-radius: 50%` 做非正方形元素的“圆形”；圆形只给
  头像、徽章点、开关滑块、滚动条徽章。

---

## 7. 间距与布局

- **4px 网格**：间距、内边距、尺寸优先取 4 的倍数（4 / 8 / 12 / 16 /
  20 / 24 / 28 / 32…）。组件内部已有 6px、10px、14px、22px 等
  视觉校正值，业务布局不要再新增非 4 倍数值。
- **常用节奏**：控件内图标与文字间距 8px；卡片内边距 20px；
  对话框内边距 28px；列表项左右内边距 16px；表单字段纵向间距 16px；
  区块纵向间距 24–32px；页面左右留白桌面 24–32px、移动 16px。
- **控件高度档**：按钮 44 / 52px，chip 与分段选项 40px，页签 ≥44px，
  输入框 / 选择器 56px，搜索栏 52px，列表项 ≥56px，菜单项 48px，
  导航项 56px，图标按钮 40×40px（触控热区靠外边距补足，见第 11 节）。
- **断点**（演示站与推荐页面布局；库本身不强制）：`≤768px` 移动布局，
  `840–1199px` 中等宽度（导航收为图标 rail），`≥1200px` 桌面
  （内容区约 1320px），`≥1600px` 内容区约 1480px。
- **内容宽度**：正文行宽不超过约 72ch；表格 / 数据区可全宽，
  但左右留白与页面其他区块对齐。

---

## 8. 字体与排版

字体族令牌：

- 品牌字 `--md-sys-typescale-brand-font`：`"Google Sans", "Plus Jakarta Sans",
  "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system,
  BlinkMacSystemFont, sans-serif`——标题、按钮、页签等品牌面。
- 正文字 `--md-sys-typescale-plain-font`：`"Roboto", "Inter", "PingFang SC",
  "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`。
- 等宽字 `--md-sys-typescale-mono-font`：`"Roboto Mono", "JetBrains Mono",
  ui-monospace, SFMono-Regular, Menlo, monospace`——代码、快捷键、数值。

字号刻度（字号 / 行高）：

| 档位 | 值 | 字重 | 典型用途 |
| --- | --- | --- | --- |
| display-large | 57 / 64 | 400 | 落地页主标题 |
| display-medium | 45 / 52 | 400 | 大标题 |
| display-small | 36 / 44 | 400 | 页面主标题 |
| headline-large | 32 / 40 | 400 | 区块标题 |
| headline-medium | 28 / 36 | 400 | 卡片大标题 |
| headline-small | 24 / 32 | 400 | 对话框标题 |
| title-large | 22 / 28 | 400 | 面板标题 |
| title-medium | 16 / 24 | 500 | 列表主行、强调正文 |
| title-small | 14 / 20 | 500 | 小标题、页签 |
| body-large | 16 / 24 | 400 | 正文、输入文字 |
| body-medium | 14 / 20 | 400 | 次级正文、说明 |
| body-small | 12 / 16 | 400 | 辅助说明 |
| label-large | 14 / 20 | 500 | 按钮、chip、菜单项 |
| label-medium | 12 / 16 | 500 | 标签、tooltip |
| label-small | 11 / 16 | 500 | 徽章、角标 |

规则：字号只从刻度取；字重只用 400 / 500（头像首字等图形字可用 650）；
中文不加字距，英文 label 可加 0.1px；数字表格用等宽或
`font-variant-numeric: tabular-nums` 对齐。

---

## 9. 海拔、描边与遮罩

| 令牌 | 浅色值 | 用途 |
| --- | --- | --- |
| `--md-sys-elevation-0` | `none` | 平面容器（默认） |
| `--md-sys-elevation-1` | `0 2px 10px rgba(0,0,0,.06), 0 1px 3px rgba(0,0,0,.04)` | elevated 卡片 / 按钮、FAB 静置 |
| `--md-sys-elevation-2` | `0 6px 24px rgba(0,0,0,.10), 0 2px 6px rgba(0,0,0,.05)` | 菜单、选择器下拉、FAB hover |
| `--md-sys-elevation-3` | `0 16px 48px rgba(0,0,0,.16), 0 4px 12px rgba(0,0,0,.08)` | 对话框、snackbar |

深色阴影更深（见令牌 CSS），但层级对应关系不变。规则：

- 阴影只表达“浮起”，不表达“重要”。同层元素同阴影。
- hover 只允许升一档（如 FAB 1→2），按下回到静置档。
- 描边用 `--md-sys-stroke-subtle`（outline-variant 32%）/
  `--md-sys-stroke-medium`（outline 20%）/
  `--md-sys-stroke-accent`（primary 18%），宽度
  `--md-sys-stroke-width: 1px`。不要用实色 outline 画大面积边框。
- 遮罩统一 `--md-sys-color-scrim`（黑 48%），不加模糊滤镜作为默认。

---

## 10. 动效

### 10.1 曲线与时长

| 类型 | 令牌 | 时长 | 用途 |
| --- | --- | --- | --- |
| Spatial 快 | `--md-sys-motion-spring-fast-spatial` | 340ms | 按压回弹、菜单展开、指示块小位移 |
| Spatial 默认 | `--md-sys-motion-spring-default-spatial` | 460ms | 页签指示块滑移、面板进出 |
| Spatial 慢 | `--md-sys-motion-spring-slow-spatial` | 620ms | 大面积位移、深浅色圆形扩散 |
| Effects 快 | `--md-sys-motion-spring-fast-effects` | 150ms | hover / 状态层、颜色变化 |
| Effects 默认 | `--md-sys-motion-spring-default-effects` | 220ms | 淡入淡出、进度填充 |
| Effects 慢 | `--md-sys-motion-spring-slow-effects` | 320ms | 大面积淡变 |
| 标准缓动 | `--md-sys-motion-easing-standard` | 按场景 | 无弹簧感的位移兜底 |

Spatial 曲线是带过冲的 `linear()` 弹簧采样，Effects 是临界阻尼
`cubic-bezier`。**空间属性（transform / 位置 / 尺寸）用 Spatial，
颜色与透明度用 Effects**，不要反过来，也不要给颜色加过冲。

JS 侧等价物：`M3_SPRINGS`（fastSpatial / defaultSpatial / slowSpatial /
fastEffects / defaultEffects）+ `animateSpring()`，参数见开发文档。

### 10.2 按压与水波纹

- 所有按钮类控件带非线性按压：按下 120ms 减速收缩到
  `--md-sys-motion-press-scale`（默认 0.96，FAB 0.93、图标按钮 0.90、
  列表项 0.99 等按尺寸校正），松开以 fast-spatial 弹簧过冲回弹。
- 水波纹从触点扩散（520ms 展开、释放后 320ms 淡出），颜色为当前
  前景色、强度为 pressed 状态层 12%。水波纹与按压收缩同时发生，
  不二选一。
- 禁用态无按压、无水波纹、无 hover 状态层。

### 10.3 深浅色切换

默认直接切换；需要仪式感时用 `revealColorMode(mode, { x, y })`
从点击点圆形扩散（620ms）。无 View Transitions 支持或用户开启
减少动效时自动降级为直接切换，业务代码无需分支。

### 10.4 减少动效

`prefers-reduced-motion: reduce` 时：弹簧曲线降级为 `ease` 且时长
缩短（120 / 160 / 200ms），按压收缩与水波纹扩散关闭，
`animateSpring()` 直接跳到终值。新增动效必须自带这一降级，
不允许只在演示站处理。

---

## 11. 交互状态与无障碍

| 状态 | 表现 |
| --- | --- |
| hover | 前景色 8% 状态层；FAB / elevated 升一档阴影 |
| focus-visible | 2px `primary` 焦点环，`outline-offset: 2px`（内嵌控件可用 -2px）；同时 12% 状态层 |
| pressed | 12% 状态层 + 按压收缩 + 水波纹 |
| selected | 反相实心色块（见 1.4）；开关 / 复选框为 primary 实心 |
| disabled | 整控件 38% 不透明度，`pointer-events: none`，不可聚焦 |
| error | error 色描边 / 文字 + `aria-invalid`，helper 文字换为错误说明 |

无障碍底线：

- 触控目标尽量 ≥44px；图标按钮本体 40px 时，靠间距保证相邻目标
  不误触，业务页面不要把多个图标按钮无间隙贴在一起。
- 纯图标控件必须有可读名称（`label` 属性 / `aria-label`）。
- 键盘可达：页签左右方向键、选择器上下键 + Enter / Esc、对话框与
  抽屉 Esc 关闭且焦点不逃逸、菜单 Esc / 点外关闭。
- 状态不只靠颜色：选中要有形状 / 图标 / 文字变化（勾选标记、
  反相色块、徽章数字），错误要有文字说明。
- 图片 `alt`、进度 `label`、评分只读态语义等按组件 API 填写，
  不要留空占位。

---

## 12. 组件默认样式速查

29 个组件的默认外观（API 细节见开发文档第 6 节）：

| 组件 | 默认样式 |
| --- | --- |
| `md-button` | `filled` 主色实心，44px 高、14px 圆角、label-large；`tonal` 为 surface-container-high 底，`elevated` 白 / 低容器底 + elevation-1，`outlined` 半透明描边，`text` 无底；`size="lg"` 52px；`layout="vertical"` 上下图文（≥56px 高） |
| `md-fab` | 56×56px、24px 圆角、primary-container 底、elevation-1；small 40px / 20px 圆角，large 96px / 32px 圆角；带 `label` 变扩展式（56px 高、左右 20px 内边距） |
| `md-icon-button` | 40×40px、14px 圆角；standard 透明底，filled 主色实心，tonal 容器底，outlined 描边；toggle 选中态按变体反相 / 容器色 |
| `md-card` | 20px 圆角、20px 内边距；filled 为 surface-container（`tonal` 是 filled 的兼容别名），elevated 为 surface-container-low + elevation-1，outlined 为 surface-container-low + 半透明描边；`textured` 加纹理底纹，`interactive` 可聚焦并带 hover 状态层 |
| `md-chip` | 40px 高、14px 圆角、surface-container-high 底；filter 选中为反相实心 + 勾选盒 |
| `md-segmented-button` | 胶囊托盘（surface-container 底、4px 内边距）+ 反相实心胶囊选中块，选项 40px 高 |
| `md-tabs` | 同分段的胶囊托盘 + 反相实心指示块弹簧滑移，页签 ≥44px 高；`variant="secondary"` 为次级样式；徽章为 error 色小胶囊 |
| `md-text-field` | 56px 高、14px 圆角、surface-container-high 整块填充、无下划线；filled 默认，outlined 为描边式；浮动标签、helper / error 文字在下方 |
| `md-select` | 同文本框的 56px tonal 填充触发器；下拉面板 20px 圆角 + elevation-2，选项 48px 高、14px 圆角，选中反相实心 + 对勾 |
| `md-search-bar` | 52px 高胶囊、surface-container-high 填充，带搜索图标、清空按钮与可选快捷键徽标（10px 圆角、等宽字） |
| `md-switch` | 52×32px 胶囊轨道；关为容器底 + outline 描边，开为 primary 实心；滑块 16→24px 弹簧滑移，按压横向拉伸 |
| `md-checkbox` | 18px 盒、6px 圆角、2px 描边；选中 primary 实心 + 白勾，indeterminate 为横杠；整行 ≥40px 可点 |
| `md-slider` | 轨道 surface-container-highest、填充 primary、4px 圆角；带 `label` 时头部显示标签与百分比数值，按下时滑块收窄 |
| `md-progress` | 线性 4px 全圆轨道（size 可调粗细）或 `variant="circular"` 圆环；indeterminate 为流动动画 |
| `md-loading-indicator` | 48px 默认（36 / 64 / 84px 档），contained 带容器底、plain 无底；形状形变动画，可暂停 |
| `md-dialog` | 32px 圆角、surface-container-high 底、elevation-3、最大宽 560px、28px 内边距；scrim 遮罩，Esc 关闭 |
| `md-drawer` | 24px 圆角（贴边侧收直）、surface-container-low 底；导航项 56px 高、14px 圆角整块色块，选中反相 / 容器色；modal 带遮罩与焦点锁定，standard 常驻 |
| `md-snackbar` | 反相表面、20px 圆角、elevation-3、最小高 52px；操作字用 inverse-primary；移动端贴底全宽 |
| `md-menu` | 面板 20px 圆角、surface-container-high 底、elevation-2、8px 内边距；菜单项 48px 高、14px 圆角 |
| `md-list` / `md-list-item` | 列表 20px 圆角容器底、8px 内边距；项 ≥56px 高、20px 圆角，选中反相实心，clickable 带水波纹 |
| `md-table` | 20px 圆角容器、表头 surface-container 底、行线半透明；striped 斑马纹，选中行 secondary-container；代码列等宽 + 10px 圆角标签，状态列容器色徽章 |
| `md-image` | 20px 圆角默认（sm 14 / lg 24 / xl 32），纹理占位 + 懒加载渐显，可带 caption |
| `md-avatar` | 40px 默认、圆形（square 为 28% 圆角）、主题渐变底 + 白色首字；有图时图片 cover 填充 |
| `md-badge` | 16px 高全圆、error 底默认；variant 用各容器色；`size="sm"` 为 6px 圆点 |
| `md-tooltip` | 反相表面、14px 圆角、label-medium；悬停 / 聚焦 180ms 淡入 + 弹簧位移 |
| `md-rating` | 26px 星星，填充用 `--cerl-accent`，hover 放大旋转弹簧；readonly 为纯展示 |
| `md-skeleton` | surface-container-high 底 + 微光扫过；rect 20px 圆角、text 8px、circular 正圆 |
| `md-divider` | 1px 半透明线；inset 左右缩 16px，vertical 竖线，label 为居中文字 + 两侧线 |
| `md-scrollbar` | 三线细轨道 + 主题渐变圆形徽章滑块显示百分比；可拖拽、点轨道跳转、箭头与键盘滚动 |

---

## 13. 页面组合范式

### 13.1 应用外壳

- 大背景 `surface`，侧栏 / 顶栏用 `surface-container-low` 或外壳色
  （演示站为 `color-mix(surface-container 78%, primary-container)`），
  主内容区面板用 `surface-container-lowest / low` 大圆角悬浮。
- 导航项 56px 高、14px 圆角整块色块，选中反相实心或容器色；
  收起为图标 rail 时 56×56px 居中。
- 顶栏高 64px；移动端只保留汉堡 + 标题 + 主题切换，导航进抽屉。

### 13.2 表单

```html
<md-card variant="filled" textured>
  <md-text-field label="工作区名称" value="cerlui"></md-text-field>
  <md-select label="配色方案" value="baseline">
    <option value="baseline">鸢尾星云</option>
    <option value="mono">银盐胶片</option>
  </md-select>
  <md-switch checked aria-label="启用纹理"></md-switch>
  <md-button variant="filled">保存</md-button>
  <md-button variant="text">取消</md-button>
</md-card>
```

字段纵向间距 16px，标签用组件自带浮动标签，不要在外部再写一排
小标题；主操作一个 filled，其余 tonal / text，不并排两个 filled。

### 13.3 列表与详情

列表用 `md-list` 容器 + `md-list-item`（leading 放头像 / 图标，
trailing 放数值 / 箭头），选中项反相实心；详情区用卡片分段，
段与段之间靠容器层级或 24px 间距，不加分割线堆叠。

### 13.4 浮层层级

从低到高：页面内容 < 抽屉（standard）< 菜单 / 选择器下拉（z 60）<
tooltip（z 70）< 对话框 / modal 抽屉 < snackbar。业务页面新增浮层时
按这个顺序取 z-index，不要用 9999 抢层。

---

## 14. 定制与换肤

允许的定制（按推荐顺序）：

1. **换预设方案 / 纹理 / 深浅**：`applyTheme()` / `applyPattern()` /
   `toggleColorMode()` / `revealColorMode()`。
2. **调纹理强度、按压深度、形状刻度**：覆盖对应令牌（见 2.2 局部覆盖）。
3. **品牌色覆盖**：不用 `applyTheme()` 时，纯 CSS 覆盖颜色令牌；
   用了 `applyTheme()` 时，在其之后用 JS 写根元素行内样式。
   覆盖必须成套：改 `primary` 就同时改 `on-primary`、
   `primary-container`、`on-primary-container` 与焦点环可读性。
4. **字体替换**：覆盖三个字体族令牌，保留中文兜底链。

禁止的定制：

- 用 `::part` / 穿透 Shadow DOM 改组件内部结构（库未暴露 part，
  强行穿透会在升级时碎掉）；需要新外观就给组件加 variant。
- 在业务 CSS 里给 `md-*` 元素写死颜色 / 圆角覆盖组件默认，
  绕过令牌系统。
- 去掉焦点环、去掉纹理系统、把按钮改胶囊——这三条是品牌底线，
  业务层不得单方面突破。

---

## 15. 评审清单

新页面 / 新组件 / 改版提交前逐项核对：

- [ ] 默认打开是 baseline 浅色 + concentric 纹理（或有意选择的方案，
      且初始化代码显式写明）
- [ ] 颜色、圆角、字号、时长全部引用令牌，无写死值（兜底值除外）
- [ ] 按钮 14px 圆角四边形；胶囊只出现在允许清单内
- [ ] 容器靠色调分层，无多余描边与重阴影；同层不叠同层
- [ ] 选中态反相实心（或开关 / 复选框的 primary 实心），状态不只靠颜色
- [ ] 纹理保留且强度合规：大面 0.10、展示 0.30、小控件与正文区无纹理
- [ ] hover / focus / pressed / disabled 四态齐全，焦点环可见
- [ ] 深色模式逐屏看过：层级分明、文字对比度 ≥4.5:1、纹理不糊字
- [ ] 移动端（≤768px）无横向溢出，触控目标不贴挤
- [ ] `prefers-reduced-motion` 下无弹簧过冲与按压收缩
- [ ] 改了令牌 / 方案 / 组件默认值时，同步更新本文、README、
      THEMES.md 与演示站

---

## 16. 规范的维护

- 本文与源码同仓维护。改默认值（令牌、方案色、组件尺寸 / 圆角 /
  动效）必须在同一批改动里更新本文对应章节；只改源码不改规范，
  或只改规范不改源码，都视为未完成。
- 演示站（`index.html` / `styles.css` / `app.js`）是规范的活样例：
  规范里写了的组合方式，演示站应能找到对应实现；演示站先行的
  实验样式不得反写进规范，除非已同步进组件库。
- 历史取向备忘：按钮圆角经历过 8px → 14px（启动器式大圆角）的
  演进，当前以 14px 为准；旧截图 / 旧演示里的 8px 不是规范。
  `mono` 曾短暂被试作默认后撤销，当前默认始终是 baseline。

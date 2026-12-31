/**
 * @cerlesse/material-ui — Material You Dynamic Theme Engine
 *
 * 6 套预设方案各有独立身份：不只是主色不同，secondary / tertiary 分属
 * 不同色相家族，并附带标志色（signature）、强调色（accent / accent2）、
 * 专属渐变、配对纹理与主题故事（meta）。applyTheme 会把这些一并写入
 * CSS 变量，并在 md-theme-change 事件中携带 meta，方便界面展示。
 * 方案 key（baseline / blue / sage / teal / amber / mono）保持不变，向后兼容。
 */

export const M3_SCHEMES = {
  baseline: {
    name: "Iris Nebula 鸢尾星云",
    tagline: "紫色星云里，藏着一抹霓虹粉与星尘青",
    story:
      "以 M3 基准紫为星云底色，secondary 换成霓虹玫红、tertiary 换成星尘青，三色像星云气体一样彼此晕染。它是 cerlui 的默认面孔，负责灵感与创造感。",
    mood: ["灵感", "梦境", "创造"],
    useCase: "创意工具 · 品牌主视觉 · AI 产品",
    pattern: "concentric",
    signature: [
      { name: "鸢尾紫", hex: "#6750A4", note: "星云底色" },
      { name: "霓虹玫红", hex: "#D81B7A", note: "灵感火花" },
      { name: "星尘青", hex: "#22B8CF", note: "星尘微光" },
    ],
    light: {
      primary: "#6750a4",
      onPrimary: "#ffffff",
      primaryContainer: "#eaddff",
      onPrimaryContainer: "#21005d",
      secondary: "#a13d7c",
      onSecondary: "#ffffff",
      secondaryContainer: "#ffd9ec",
      onSecondaryContainer: "#3d0026",
      tertiary: "#006a8a",
      onTertiary: "#ffffff",
      tertiaryContainer: "#bfe9f7",
      onTertiaryContainer: "#001f2b",
      accent: "#c2186b",
      onAccent: "#ffffff",
      accent2: "#0e9bb5",
      onAccent2: "#002830",
      gradientFrom: "#6750a4",
      gradientVia: "#d81b7a",
      gradientTo: "#22b8cf",
      patternColor: "#a13d7c",
      surface: "#fef7ff",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#f7f2fa",
      surfaceContainer: "#f3edf7",
      surfaceContainerHigh: "#ece6f0",
      surfaceContainerHighest: "#e6e0e9",
      onSurface: "#1d1b20",
      onSurfaceVariant: "#49454f",
      outline: "#79747e",
      outlineVariant: "#cac4d0",
      inverseSurface: "#322f35",
      inverseOnSurface: "#f5eff7",
      inversePrimary: "#d0bcff",
    },
    dark: {
      primary: "#e2d6ff",
      onPrimary: "#381e72",
      primaryContainer: "#5b3aab",
      onPrimaryContainer: "#f5f0ff",
      secondary: "#f7b9de",
      onSecondary: "#4a1030",
      secondaryContainer: "#a53076",
      onSecondaryContainer: "#fff0f7",
      tertiary: "#90def3",
      onTertiary: "#003644",
      tertiaryContainer: "#006987",
      onTertiaryContainer: "#e1f4fb",
      accent: "#ff8eca",
      onAccent: "#4a0028",
      accent2: "#5be1f7",
      onAccent2: "#00303c",
      gradientFrom: "#e2d6ff",
      gradientVia: "#ff8eca",
      gradientTo: "#5be1f7",
      patternColor: "#f7b9de",
      surface: "#1f1b26",
      surfaceContainerLowest: "#17141e",
      surfaceContainerLow: "#29262f",
      surfaceContainer: "#2e2a37",
      surfaceContainerHigh: "#393642",
      surfaceContainerHighest: "#45414f",
      onSurface: "#ece7ee",
      onSurfaceVariant: "#e1dde5",
      outline: "#aca8b3",
      outlineVariant: "#5f5869",
      inverseSurface: "#e6e0e9",
      inverseOnSurface: "#322f35",
      inversePrimary: "#6750a4",
    },
  },
  blue: {
    name: "Cobalt Depth 深海钴蓝",
    tagline: "钴蓝的秩序，电光青的速度，信号黄的提醒",
    story:
      "钴蓝负责可信与秩序，secondary 沉入深海青，tertiary 亮起信号绿，再用一记信号黄做关键提醒。像深海探测仪的仪表盘，冷静但不沉闷。",
    mood: ["可信", "精密", "速度"],
    useCase: "数据平台 · SaaS · 金融科技",
    pattern: "arcs",
    signature: [
      { name: "钴蓝", hex: "#0B57D0", note: "秩序与可信" },
      { name: "电光青", hex: "#00A3C7", note: "数据流光" },
      { name: "信号黄", hex: "#F5B800", note: "关键提醒" },
    ],
    light: {
      primary: "#0b57d0",
      onPrimary: "#ffffff",
      primaryContainer: "#d3e3fd",
      onPrimaryContainer: "#041e49",
      secondary: "#00708c",
      onSecondary: "#ffffff",
      secondaryContainer: "#bfe9f5",
      onSecondaryContainer: "#00222e",
      tertiary: "#1c7a3f",
      onTertiary: "#ffffff",
      tertiaryContainer: "#b9ecc6",
      onTertiaryContainer: "#052b14",
      accent: "#007596", /* 电光青压深：作白底文字 5.27:1 过 AA；标志色/渐变仍用 #00A3C7 */
      onAccent: "#ffffff",
      accent2: "#f5b800",
      onAccent2: "#2b1d00",
      gradientFrom: "#0b57d0",
      gradientVia: "#00a3c7",
      gradientTo: "#37c978",
      patternColor: "#00708c",
      surface: "#ffffff",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#f8fafd",
      surfaceContainer: "#f0f4f9",
      surfaceContainerHigh: "#e9eef6",
      surfaceContainerHighest: "#dde3ea",
      onSurface: "#1f1f1f",
      onSurfaceVariant: "#444746",
      outline: "#747775",
      outlineVariant: "#c4c7c5",
      inverseSurface: "#303030",
      inverseOnSurface: "#f2f2f2",
      inversePrimary: "#a8c7fa",
    },
    dark: {
      primary: "#bdd6fe",
      onPrimary: "#062e6f",
      primaryContainer: "#044fc8",
      onPrimaryContainer: "#f0f6fe",
      secondary: "#90e2f3",
      onSecondary: "#003644",
      secondaryContainer: "#007191",
      onSecondaryContainer: "#e0f4fa",
      tertiary: "#8eeaae",
      onTertiary: "#05331a",
      tertiaryContainer: "#11742e",
      onTertiaryContainer: "#d7f4de",
      accent: "#42d2f2",
      onAccent: "#002b38",
      accent2: "#ffd861",
      onAccent2: "#332400",
      gradientFrom: "#bdd6fe",
      gradientVia: "#42d2f2",
      gradientTo: "#ffd861",
      patternColor: "#90e2f3",
      surface: "#1e1e20",
      surfaceContainerLowest: "#171616",
      surfaceContainerLow: "#27272a",
      surfaceContainer: "#2a2d30",
      surfaceContainerHigh: "#35393d",
      surfaceContainerHighest: "#41464a",
      onSurface: "#ebebeb",
      onSurfaceVariant: "#dbdedc",
      outline: "#a6aca8",
      outlineVariant: "#59605e",
      inverseSurface: "#e3e3e3",
      inverseOnSurface: "#303030",
      inversePrimary: "#0b57d0",
    },
  },
  sage: {
    name: "Sage & Clay 苔原陶土",
    tagline: "鼠尾草的绿，配上手作陶土的暖",
    story:
      "鼠尾草绿打底，secondary 换成手作陶土的赭红，tertiary 是晒过太阳的奶油黄。像一间有植物、有陶器、窗边有光的工作室，天然且有人味。",
    mood: ["天然", "手作", "松弛"],
    useCase: "健康生活 · 有机品牌 · 植物与家居",
    pattern: "capsules",
    signature: [
      { name: "鼠尾草绿", hex: "#386A20", note: "植物底色" },
      { name: "陶土赭红", hex: "#C75B39", note: "手作温度" },
      { name: "奶油黄", hex: "#E9C46A", note: "窗边日光" },
    ],
    light: {
      primary: "#386a20",
      onPrimary: "#ffffff",
      primaryContainer: "#b8f397",
      onPrimaryContainer: "#072100",
      secondary: "#9a4a2f",
      onSecondary: "#ffffff",
      secondaryContainer: "#ffdbcc",
      onSecondaryContainer: "#3a1505",
      tertiary: "#7a6200",
      onTertiary: "#ffffff",
      tertiaryContainer: "#f2e2a4",
      onTertiaryContainer: "#2b2200",
      accent: "#b34a2a",
      onAccent: "#ffffff",
      accent2: "#e9c46a",
      onAccent2: "#33270a",
      gradientFrom: "#386a20",
      gradientVia: "#d9a441",
      gradientTo: "#c75b39",
      patternColor: "#9a4a2f",
      surface: "#fdfdf5",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#f7f8ee",
      surfaceContainer: "#f1f2e8",
      surfaceContainerHigh: "#ebece2",
      surfaceContainerHighest: "#e5e6dc",
      onSurface: "#1a1c18",
      onSurfaceVariant: "#43483e",
      outline: "#74796d",
      outlineVariant: "#c3c8bb",
      inverseSurface: "#2f312c",
      inverseOnSurface: "#f1f1ea",
      inversePrimary: "#9cd67d",
    },
    dark: {
      primary: "#a9e28b",
      onPrimary: "#113800",
      primaryContainer: "#2c7606",
      onPrimaryContainer: "#cff7b9",
      secondary: "#f7c3ad",
      onSecondary: "#4a2110",
      secondaryContainer: "#974325",
      onSecondaryContainer: "#fff4f0",
      tertiary: "#edd88a",
      onTertiary: "#3a2f00",
      tertiaryContainer: "#7b6400",
      onTertiaryContainer: "#f7edc6",
      accent: "#f89569",
      onAccent: "#3d1608",
      accent2: "#f8dc98",
      onAccent2: "#33270a",
      gradientFrom: "#a9e28b",
      gradientVia: "#f89569",
      gradientTo: "#f8dc98",
      patternColor: "#f7c3ad",
      surface: "#1d211a",
      surfaceContainerLowest: "#161a12",
      surfaceContainerLow: "#272c22",
      surfaceContainer: "#2c3227",
      surfaceContainerHigh: "#373d32",
      surfaceContainerHighest: "#444a3c",
      onSurface: "#ebece7",
      onSurfaceVariant: "#daddd4",
      outline: "#a7ac9f",
      outlineVariant: "#5a6251",
      inverseSurface: "#e2e3dc",
      inverseOnSurface: "#2f312c",
      inversePrimary: "#386a20",
    },
  },
  teal: {
    name: "Coral Lagoon 珊瑚礁湖",
    tagline: "礁湖的青，珊瑚的橙，沙滩的金",
    story:
      "海洋青是礁湖的水面，secondary 潜入礁湖蓝，tertiary 直接搬来一丛珊瑚橙，强调色再撒一把沙滩金。清爽里带着热带的心跳，适合让人想出发的界面。",
    mood: ["清爽", "热带", "出发"],
    useCase: "旅行出行 · 海洋与户外 · 年轻消费品牌",
    pattern: "waves",
    signature: [
      { name: "礁湖青", hex: "#006A6A", note: "礁湖水面" },
      { name: "珊瑚橙", hex: "#FF7A59", note: "珊瑚心跳" },
      { name: "沙滩金", hex: "#F4C95D", note: "沙滩日光" },
    ],
    light: {
      primary: "#006a6a",
      onPrimary: "#ffffff",
      primaryContainer: "#9cf1f0",
      onPrimaryContainer: "#002020",
      secondary: "#005f8a",
      onSecondary: "#ffffff",
      secondaryContainer: "#bfe6f7",
      onSecondaryContainer: "#001f30",
      tertiary: "#b23a2e",
      onTertiary: "#ffffff",
      tertiaryContainer: "#ffdad2",
      onTertiaryContainer: "#3d0a05",
      accent: "#cf3f2a",
      onAccent: "#ffffff",
      accent2: "#f4c95d",
      onAccent2: "#33240a",
      gradientFrom: "#006a6a",
      gradientVia: "#0e9bb5",
      gradientTo: "#ff7a59",
      patternColor: "#cf3f2a",
      surface: "#f4fbfa",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#eef5f4",
      surfaceContainer: "#e8efef",
      surfaceContainerHigh: "#e3e9e9",
      surfaceContainerHighest: "#dde4e3",
      onSurface: "#161d1d",
      onSurfaceVariant: "#3f4948",
      outline: "#6f7979",
      outlineVariant: "#bec9c8",
      inverseSurface: "#2b3232",
      inverseOnSurface: "#ecf2f1",
      inversePrimary: "#80d5d4",
    },
    dark: {
      primary: "#8de1e0",
      onPrimary: "#003737",
      primaryContainer: "#007274",
      onPrimaryContainer: "#bef6f5",
      secondary: "#a2dbf9",
      onSecondary: "#00334a",
      secondaryContainer: "#006c94",
      onSecondaryContainer: "#e1f3fb",
      tertiary: "#ffc9b9",
      onTertiary: "#4d150c",
      tertiaryContainer: "#9c301f",
      onTertiaryContainer: "#fff3f0",
      accent: "#ff9b84",
      onAccent: "#3d0f06",
      accent2: "#fddf82",
      onAccent2: "#33240a",
      gradientFrom: "#8de1e0",
      gradientVia: "#ff9b84",
      gradientTo: "#fddf82",
      patternColor: "#ff9f8a",
      surface: "#172323",
      surfaceContainerLowest: "#0f1b1b",
      surfaceContainerLow: "#202c2c",
      surfaceContainer: "#253232",
      surfaceContainerHigh: "#323d3d",
      surfaceContainerHighest: "#3e4a4a",
      onSurface: "#e8edec",
      onSurfaceVariant: "#d6dfde",
      outline: "#a1adac",
      outlineVariant: "#526362",
      inverseSurface: "#dde4e3",
      inverseOnSurface: "#2b3232",
      inversePrimary: "#006a6a",
    },
  },
  amber: {
    name: "Honey Lava 蜂蜜熔岩",
    tagline: "蜂蜜的甜，熔岩的热，浆果的酸",
    story:
      "琥珀金是流淌的蜂蜜，secondary 烧成熔岩橙，tertiary 留一片罗勒叶的绿解腻，强调色再点一颗浆果紫。温暖、浓郁、有食欲，天生为促销与餐桌而生。",
    mood: ["温暖", "浓郁", "食欲"],
    useCase: "餐饮美食 · 电商促销 · 温暖型品牌",
    pattern: "diamonds",
    signature: [
      { name: "蜂蜜金", hex: "#D99B00", note: "流淌的甜" },
      { name: "熔岩橙", hex: "#FF7A00", note: "刚出炉的热" },
      { name: "浆果紫", hex: "#8E2A5C", note: "酸甜点缀" },
    ],
    light: {
      primary: "#7a5900",
      onPrimary: "#ffffff",
      primaryContainer: "#ffdea1",
      onPrimaryContainer: "#261900",
      secondary: "#9a3d00",
      onSecondary: "#ffffff",
      secondaryContainer: "#ffdcc4",
      onSecondaryContainer: "#331200",
      tertiary: "#3f6b35",
      onTertiary: "#ffffff",
      tertiaryContainer: "#cdebc4",
      onTertiaryContainer: "#0c2b08",
      accent: "#c24e00",
      onAccent: "#ffffff",
      accent2: "#8e2a5c",
      onAccent2: "#ffffff",
      gradientFrom: "#d99b00",
      gradientVia: "#ff7a00",
      gradientTo: "#c2185b",
      patternColor: "#9a3d00",
      surface: "#fff9ee",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#fbf3e4",
      surfaceContainer: "#f5eddc",
      surfaceContainerHigh: "#efe7d6",
      surfaceContainerHighest: "#e9e1d0",
      onSurface: "#201b13",
      onSurfaceVariant: "#4e4639",
      outline: "#807667",
      outlineVariant: "#d1c5b4",
      inverseSurface: "#353027",
      inverseOnSurface: "#faf0e2",
      inversePrimary: "#f5c144",
    },
    dark: {
      primary: "#fdcc55",
      onPrimary: "#402d00",
      primaryContainer: "#805d00",
      onPrimaryContainer: "#ffebc7",
      secondary: "#ffc8a3",
      onSecondary: "#4a2200",
      secondaryContainer: "#9e4807",
      onSecondaryContainer: "#fff3ea",
      tertiary: "#b2e2a7",
      onTertiary: "#1c3a16",
      tertiaryContainer: "#386f2f",
      onTertiaryContainer: "#e5f5e0",
      accent: "#ffa551",
      onAccent: "#3d1e00",
      accent2: "#f899c7",
      onAccent2: "#3d0f28",
      gradientFrom: "#fdcc55",
      gradientVia: "#ffa551",
      gradientTo: "#f899c7",
      patternColor: "#ffc8a3",
      surface: "#272012",
      surfaceContainerLowest: "#1f180c",
      surfaceContainerLow: "#31291c",
      surfaceContainer: "#362e21",
      surfaceContainerHigh: "#42392c",
      surfaceContainerHighest: "#4f4537",
      onSurface: "#f2ebe2",
      onSurfaceVariant: "#e3dbd0",
      outline: "#b2a89b",
      outlineVariant: "#6a5e4b",
      inverseSurface: "#ece1d4",
      inverseOnSurface: "#353027",
      inversePrimary: "#7a5900",
    },
  },
  mono: {
    name: "Silver Halide 银盐胶片",
    tagline: "没有颜色，只有光与银盐的层次",
    story:
      "全套只用黑、白与银灰：墨黑负责态度，石墨负责结构，银灰负责呼吸，容器甚至故意反相成深色。像一张银盐胶片，克制、锐利、过目不忘。",
    mood: ["克制", "锐利", "经典"],
    useCase: "摄影与出版 · 极简品牌 · 高对比无障碍界面",
    pattern: "halftone",
    signature: [
      { name: "墨黑", hex: "#111111", note: "态度" },
      { name: "石墨灰", hex: "#6E6E6E", note: "结构" },
      { name: "银盐白", hex: "#F5F5F5", note: "呼吸" },
    ],
    light: {
      primary: "#0d0d0d",
      onPrimary: "#ffffff",
      primaryContainer: "#1a1a1a",
      onPrimaryContainer: "#ffffff",
      secondary: "#333333",
      onSecondary: "#ffffff",
      secondaryContainer: "#222222",
      onSecondaryContainer: "#ffffff",
      tertiary: "#4a4a4a",
      onTertiary: "#ffffff",
      tertiaryContainer: "#d4d4d4",
      onTertiaryContainer: "#0d0d0d",
      accent: "#000000",
      onAccent: "#ffffff",
      accent2: "#8a8a8a",
      onAccent2: "#111111",
      gradientFrom: "#111111",
      gradientVia: "#6e6e6e",
      gradientTo: "#d9d9d9",
      patternColor: "#111111",
      surface: "#fafafa",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#f4f4f4",
      surfaceContainer: "#ededed",
      surfaceContainerHigh: "#e4e4e4",
      surfaceContainerHighest: "#dadada",
      onSurface: "#0d0d0d",
      onSurfaceVariant: "#4a4a4a",
      outline: "#707070",
      outlineVariant: "#c4c4c4",
      inverseSurface: "#161616",
      inverseOnSurface: "#f5f5f5",
      inversePrimary: "#ffffff",
    },
    dark: {
      primary: "#ece9e9",
      onPrimary: "#0d0d0d",
      primaryContainer: "#ece9e9",
      onPrimaryContainer: "#202020",
      secondary: "#e3dede",
      onSecondary: "#0d0d0d",
      secondaryContainer: "#ebe8e8",
      onSecondaryContainer: "#202020",
      tertiary: "#bbafaf",
      onTertiary: "#0d0d0d",
      tertiaryContainer: "#4e4545",
      onTertiaryContainer: "#f7f7f7",
      accent: "#ece9e9",
      onAccent: "#000000",
      accent2: "#c4baba",
      onAccent2: "#111111",
      gradientFrom: "#ece9e9",
      gradientVia: "#ece9e9",
      gradientTo: "#c4baba",
      patternColor: "#ece9e9",
      surface: "#161515",
      surfaceContainerLowest: "#0d0d0d",
      surfaceContainerLow: "#212020",
      surfaceContainer: "#292727",
      surfaceContainerHigh: "#343131",
      surfaceContainerHighest: "#3f3c3c",
      onSurface: "#ebebeb",
      onSurfaceVariant: "#cdcbcb",
      outline: "#a5a2a2",
      outlineVariant: "#514d4d",
      inverseSurface: "#f5f5f5",
      inverseOnSurface: "#121212",
      inversePrimary: "#0d0d0d",
    },
  },
};

const TOKEN_MAP = {
  primary: "--md-sys-color-primary",
  onPrimary: "--md-sys-color-on-primary",
  primaryContainer: "--md-sys-color-primary-container",
  onPrimaryContainer: "--md-sys-color-on-primary-container",
  secondary: "--md-sys-color-secondary",
  onSecondary: "--md-sys-color-on-secondary",
  secondaryContainer: "--md-sys-color-secondary-container",
  onSecondaryContainer: "--md-sys-color-on-secondary-container",
  tertiary: "--md-sys-color-tertiary",
  onTertiary: "--md-sys-color-on-tertiary",
  tertiaryContainer: "--md-sys-color-tertiary-container",
  onTertiaryContainer: "--md-sys-color-on-tertiary-container",
  // cerlui 专属强调色与渐变：每套方案的标志性颜色，超出 M3 标准角色
  accent: "--cerl-accent",
  onAccent: "--cerl-on-accent",
  accent2: "--cerl-accent-2",
  onAccent2: "--cerl-on-accent-2",
  gradientFrom: "--cerl-gradient-from",
  gradientVia: "--cerl-gradient-via",
  gradientTo: "--cerl-gradient-to",
  patternColor: "--md-sys-pattern-color",
  surface: "--md-sys-color-surface",
  surfaceContainerLowest: "--md-sys-color-surface-container-lowest",
  surfaceContainerLow: "--md-sys-color-surface-container-low",
  surfaceContainer: "--md-sys-color-surface-container",
  surfaceContainerHigh: "--md-sys-color-surface-container-high",
  surfaceContainerHighest: "--md-sys-color-surface-container-highest",
  onSurface: "--md-sys-color-on-surface",
  onSurfaceVariant: "--md-sys-color-on-surface-variant",
  outline: "--md-sys-color-outline",
  outlineVariant: "--md-sys-color-outline-variant",
  inverseSurface: "--md-sys-color-inverse-surface",
  inverseOnSurface: "--md-sys-color-inverse-on-surface",
  inversePrimary: "--md-sys-color-inverse-primary",
};

export const M3_PATTERNS = {
  concentric: { name: "同心圆环", cssVar: "var(--md-sys-pattern-concentric)" },
  arcs: { name: "几何半圆", cssVar: "var(--md-sys-pattern-arcs)" },
  waves: { name: "波浪律动", cssVar: "var(--md-sys-pattern-waves)" },
  diamonds: { name: "菱格星阵", cssVar: "var(--md-sys-pattern-diamonds)" },
  capsules: { name: "胶囊节拍", cssVar: "var(--md-sys-pattern-capsules)" },
  halftone: { name: "银盐网点", cssVar: "var(--md-sys-pattern-halftone)" },
};

let activeSchemeKey = "baseline";
let activePatternKey = "concentric";
let activeMode = "light";

/** SSR-safe root element lookup (undefined on the server). */
function rootTarget(target) {
  if (target) return target;
  return typeof document !== "undefined" ? document.documentElement : undefined;
}

function dispatchGlobal(name, detail) {
  if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") {
    window.dispatchEvent(new CustomEvent(name, { detail }));
  }
}

/** Current scheme / pattern / mode snapshot (works on the server too). */
export function getThemeState() {
  return { scheme: activeSchemeKey, pattern: activePatternKey, mode: activeMode };
}

/** 取某套方案的独特内容（名称 / 故事 / 标志色 / 配对纹理等）。 */
export function getSchemeMeta(schemeKey = activeSchemeKey) {
  const key = schemeKey in M3_SCHEMES ? schemeKey : "baseline";
  const { name, tagline, story, mood, useCase, pattern, signature } = M3_SCHEMES[key];
  return { key, name, tagline, story, mood, useCase, pattern, signature };
}

export function getColorMode(target) {
  const el = rootTarget(target);
  if (!el) return activeMode;
  return el.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function applyPattern(patternKey = activePatternKey, target) {
  const key = patternKey in M3_PATTERNS ? patternKey : "concentric";
  activePatternKey = key;
  const el = rootTarget(target);
  if (el) el.style.setProperty("--md-sys-pattern-active", M3_PATTERNS[key].cssVar);
  dispatchGlobal("md-pattern-change", { pattern: key });
  return key;
}

export function applyTheme(schemeKey = activeSchemeKey, mode = getColorMode(), target) {
  const scheme = M3_SCHEMES[schemeKey] || M3_SCHEMES.baseline;
  activeSchemeKey = schemeKey in M3_SCHEMES ? schemeKey : "baseline";
  const resolvedMode = mode === "dark" ? "dark" : "light";
  activeMode = resolvedMode;
  const palette = scheme[resolvedMode];

  // On the server there is no DOM to paint: remember the choice and
  // return the palette so SSR code can inline exportThemeCSS() etc.
  const el = rootTarget(target);
  if (el) {
    el.setAttribute("data-theme", resolvedMode);
    el.setAttribute("data-scheme", activeSchemeKey);
    Object.entries(TOKEN_MAP).forEach(([key, cssVar]) => {
      if (palette[key]) el.style.setProperty(cssVar, palette[key]);
    });
    if (!palette.patternColor && palette.primary) {
      el.style.setProperty("--md-sys-pattern-color", palette.primary);
    }
  }

  dispatchGlobal("md-theme-change", {
    scheme: activeSchemeKey,
    mode: resolvedMode,
    palette,
    pattern: activePatternKey,
    meta: getSchemeMeta(activeSchemeKey),
  });

  return palette;
}

export function setColorMode(mode, target) {
  return applyTheme(activeSchemeKey, mode, target);
}

/**
 * Circular-reveal color-mode switch: the new mode expands as a circle
 * from the given point (usually the toggle button center) via the
 * View Transitions API. Falls back to an instant switch when the API
 * is unavailable or the user prefers reduced motion.
 * revealColorMode("dark", { x: 120, y: 64 })
 */
export function revealColorMode(mode, { x, y, duration = 620, target } = {}) {
  const apply = () => applyTheme(activeSchemeKey, mode, target);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof document === "undefined" || typeof document.startViewTransition !== "function" || x == null || y == null) {
    return apply();
  }
  if (!document.getElementById("cerl-reveal-style")) {
    const style = document.createElement("style");
    style.id = "cerl-reveal-style";
    style.textContent =
      "::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}" +
      "::view-transition-new(root){z-index:1}::view-transition-old(root){z-index:0}";
    document.head.appendChild(style);
  }
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(apply);
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration, easing: "cubic-bezier(0.2, 0, 0, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  }).catch(() => {});
  return transition;
}

export function toggleColorMode(target) {
  const next = getColorMode(target) === "dark" ? "light" : "dark";
  return applyTheme(activeSchemeKey, next, target);
}

export function exportThemeCSS(schemeKey = activeSchemeKey, mode = getColorMode()) {
  const scheme = M3_SCHEMES[schemeKey] || M3_SCHEMES.baseline;
  const palette = scheme[mode === "dark" ? "dark" : "light"];
  const lines = Object.entries(TOKEN_MAP)
    .filter(([k]) => palette[k])
    .map(([k, cssVar]) => `  ${cssVar}: ${palette[k]};`);
  return `:root {\n${lines.join("\n")}\n}`;
}

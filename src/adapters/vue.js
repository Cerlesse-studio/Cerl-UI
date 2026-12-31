/**
 * cerlui — Vue 3 Integration
 *
 * - CerluiPlugin: registers theme/pattern init, $cerlui global
 *   properties and provide("cerlui"). Pass { vue, components: true }
 *   to also register CerlButton / CerlTextField / ... wrapper
 *   components with v-model support, or pass a prebuilt
 *   { components } map from createVueComponents(Vue).
 * - createVueComponents(Vue): wrapper components for every tag.
 *   Form controls support v-model (value / checked / selected /
 *   open depending on the component) and emit update:modelValue
 *   plus the native change/input events.
 * - isCerluiElement(tag): for compilerOptions.isCustomElement.
 *
 * Vue primitives are passed in instead of imported, keeping this
 * module zero-dependency and SSR-safe (Nuxt etc. can import it on
 * the server; components upgrade on the client).
 */

import * as Cerlui from "../index.js";
import { applyProps, CERLUI_TAGS } from "./shared.js";

export function isCerluiElement(tag) {
  return tag.startsWith("md-");
}

/** Which property v-model binds to, per tag. */
const MODEL_PROP = {
  "md-switch": "checked",
  "md-checkbox": "checked",
  "md-chip": "selected",
  "md-icon-button": "selected",
  "md-dialog": "open",
  "md-drawer": "open",
  "md-menu": "open",
  "md-tab": "active",
  "md-tab-panel": "active",
};

function modelValueFromEvent(tag, event) {
  const detail = event?.detail || {};
  if (MODEL_PROP[tag] === "checked") return Boolean(detail.checked);
  if (MODEL_PROP[tag] === "selected") return Boolean(detail.selected);
  if (MODEL_PROP[tag] === "open" || MODEL_PROP[tag] === "active") {
    return event.type === "open" ? true : event.type === "close" ? false : detail.value;
  }
  return detail.value;
}

export function createVueComponent(Vue, tagName) {
  const { defineComponent, h, ref, watch, onMounted, onBeforeUnmount } = Vue;
  if (!defineComponent || !h || !ref || !watch) {
    throw new TypeError("createVueComponent(Vue, tag): pass the Vue module (defineComponent/h/ref/watch)");
  }
  const modelProp = MODEL_PROP[tagName] || "value";
  const name =
    "Cerl" +
    tagName
      .replace(/^md-/, "")
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("");

  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      modelValue: { default: undefined },
    },
    emits: ["update:modelValue", "change", "input", "search", "clear", "close", "open", "sort", "selection-change", "scroll"],
    setup(props, { attrs, slots, emit }) {
      const elRef = ref(null);
      let prevAttrs = {};

      const cleanAttrs = () =>
        Object.fromEntries(Object.entries(attrs).filter(([k]) => !/^on[A-Z]/.test(k)));

      const sync = () => {
        const el = elRef.value;
        if (!el) return;
        const clean = cleanAttrs();
        applyProps(el, clean, prevAttrs);
        prevAttrs = { ...clean };
        if (props.modelValue !== undefined) {
          try { el[modelProp] = props.modelValue; } catch { /* read-only */ }
        }
      };

      onMounted(sync);
      watch(() => [props.modelValue, attrs], sync, { deep: true });

      const listeners = {};
      for (const eventName of ["change", "input", "search", "clear", "close", "open", "sort", "selection-change", "scroll"]) {
        listeners[`on${eventName}`] = (event) => {
          emit(eventName, event);
          if (eventName === "change" || eventName === "input" || eventName === "close" || eventName === "open") {
            const next = modelValueFromEvent(tagName, event);
            if (next !== undefined) emit("update:modelValue", next);
          }
        };
      }

      return () =>
        h(
          tagName,
          {
            ...cleanAttrs(),
            ...listeners,
            ref: elRef,
          },
          slots
        );
    },
  });
}

/** Wrapper components for all 34 tags: { CerlButton, ... }. */
export function createVueComponents(Vue) {
  const out = {};
  for (const tag of CERLUI_TAGS) {
    const comp = createVueComponent(Vue, tag);
    out[comp.name] = comp;
  }
  return out;
}

export const CerluiPlugin = {
  install(app, options = {}) {
    if (options.scheme || options.mode) {
      Cerlui.applyTheme(options.scheme || "baseline", options.mode || "light");
    }
    if (options.pattern) {
      Cerlui.applyPattern(options.pattern);
    }
    const components =
      options.components === true && options.vue
        ? createVueComponents(options.vue)
        : options.components && typeof options.components === "object"
          ? options.components
          : null;
    if (components) {
      for (const [name, comp] of Object.entries(components)) {
        app.component(name, comp);
      }
    }
    app.config.globalProperties.$cerlui = Cerlui;
    app.provide("cerlui", Cerlui);
  },
};

// Backwards-compatible aliases
export const isCerlesseElement = isCerluiElement;
export const CerlesseMaterialPlugin = CerluiPlugin;

export { CERLUI_TAGS, isCerluiTag } from "./shared.js";
export * from "../index.js";

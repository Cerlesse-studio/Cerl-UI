/**
 * Material Design 3 Press-and-Release Physics Ripple for Shadow DOM components.
 * Expands with decelerated velocity on pointerdown, holds softly while pressed,
 * and fades out gracefully upon pointerup/pointerleave.
 */

export const RIPPLE_STYLES = `
  .md-ripple {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    opacity: var(--md-sys-state-pressed-opacity, 0.12);
    background-color: currentColor;
    pointer-events: none;
    will-change: transform, opacity;
    transition:
      transform 520ms var(--md-sys-motion-spring-fast-effects, cubic-bezier(0.31, 0.94, 0.34, 1)),
      opacity 320ms var(--md-sys-motion-spring-default-effects, cubic-bezier(0.34, 0.8, 0.34, 1));
  }
  .md-ripple.expand {
    transform: scale(2.6);
  }
  .md-ripple.fade-out {
    opacity: 0;
  }
`;

export function attachRipple(surfaceEl) {
  if (!surfaceEl) return;

  surfaceEl.addEventListener("pointerdown", (e) => {
    if (surfaceEl.disabled || surfaceEl.getAttribute("aria-disabled") === "true") return;

    const rect = surfaceEl.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "md-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    surfaceEl.appendChild(ripple);
    // Force layout before triggering physics expansion
    ripple.getBoundingClientRect();
    ripple.classList.add("expand");

    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      ripple.classList.add("fade-out");
      setTimeout(() => ripple.remove(), 360);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };

    window.addEventListener("pointerup", release, { once: true });
    window.addEventListener("pointercancel", release, { once: true });
    surfaceEl.addEventListener("pointerleave", release, { once: true });
  });
}

/**
 * Non-linear press animation shared by all button-like components:
 * press-in is a quick decelerating squash, release springs back with a
 * slight overshoot (M3 Expressive fast-spatial spring). Add the
 * `md-pressable` class to the inner button element; tune depth with
 * --md-sys-motion-press-scale.
 */
export const PRESS_STYLES = `
  .md-pressable {
    transition:
      transform var(--md-sys-motion-press-release-duration, 340ms)
        var(--md-sys-motion-spring-fast-spatial, cubic-bezier(0.34, 1.56, 0.64, 1)),
      background-color var(--md-sys-motion-duration-fast-effects, 150ms)
        var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
      color var(--md-sys-motion-duration-fast-effects, 150ms)
        var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
      box-shadow var(--md-sys-motion-duration-fast-effects, 150ms)
        var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
      border-color var(--md-sys-motion-duration-fast-effects, 150ms)
        var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
  }
  .md-pressable:active:not(:disabled):not([aria-disabled="true"]) {
    transform: scale(var(--md-sys-motion-press-scale, 0.96));
    transition:
      transform var(--md-sys-motion-press-in-duration, 120ms)
        var(--md-sys-motion-press-in-easing, cubic-bezier(0.34, 1.3, 0.64, 1)),
      background-color var(--md-sys-motion-duration-fast-effects, 150ms)
        var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
  }
  @media (prefers-reduced-motion: reduce) {
    .md-pressable, .md-pressable:active { transition: none; transform: none; }
    .md-ripple { transition: opacity 120ms ease; }
  }
`;

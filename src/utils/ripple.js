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
    opacity: 0.2;
    background-color: currentColor;
    pointer-events: none;
    will-change: transform, opacity;
    transition:
      transform 420ms cubic-bezier(0.2, 0, 0, 1),
      opacity 260ms cubic-bezier(0.34, 0.8, 0.34, 1);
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
      setTimeout(() => ripple.remove(), 300);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };

    window.addEventListener("pointerup", release, { once: true });
    window.addEventListener("pointercancel", release, { once: true });
    surfaceEl.addEventListener("pointerleave", release, { once: true });
  });
}

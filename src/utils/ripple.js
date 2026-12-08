/**
 * Shared Material Design 3 pointer ripple utility for Shadow DOM components.
 */

export const RIPPLE_STYLES = `
  .md-ripple {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: md-ripple-expand 520ms cubic-bezier(0.2, 0, 0, 1);
    background-color: currentColor;
    opacity: 0.18;
    pointer-events: none;
  }
  @keyframes md-ripple-expand {
    to {
      transform: scale(4);
      opacity: 0;
    }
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
    ripple.addEventListener("animationend", () => ripple.remove());
  });
}

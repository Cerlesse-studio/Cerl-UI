/**
 * @cerlesse/material-ui — Material Design 3 Spring Physics Motion Engine
 * Implements damped harmonic oscillator springs (Spatial with overshoot, Effects critically damped).
 */

export const M3_SPRINGS = {
  fastSpatial: { stiffness: 800, damping: 32, mass: 1 },     // ~0.8 damping ratio, snappy bounce
  defaultSpatial: { stiffness: 380, damping: 24, mass: 1 },  // ~0.62 damping ratio, expressive overshoot
  slowSpatial: { stiffness: 200, damping: 20, mass: 1 },     // ~0.70 damping ratio, graceful glide
  fastEffects: { stiffness: 1200, damping: 68, mass: 1 },    // critically damped, no overshoot
  defaultEffects: { stiffness: 600, damping: 49, mass: 1 },  // critically damped, smooth settle
};

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Real-time damped harmonic oscillator spring animation.
 */
export function animateSpring({
  from = 0,
  to = 1,
  velocity = 0,
  stiffness = M3_SPRINGS.defaultSpatial.stiffness,
  damping = M3_SPRINGS.defaultSpatial.damping,
  mass = M3_SPRINGS.defaultSpatial.mass,
  precision = 0.002,
  onUpdate,
  onComplete,
}) {
  if (prefersReducedMotion() || typeof requestAnimationFrame !== "function") {
    // SSR / reduced motion: settle instantly instead of throwing.
    onUpdate?.(to);
    onComplete?.();
    return () => {};
  }

  let position = from;
  let vel = velocity;
  let lastTime = performance.now();
  let rafId = null;

  function step(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.032);
    lastTime = now;

    const displacement = position - to;
    const springForce = -stiffness * displacement;
    const dampingForce = -damping * vel;
    const accel = (springForce + dampingForce) / mass;

    vel += accel * dt;
    position += vel * dt;

    onUpdate?.(position);

    if (Math.abs(vel) < precision && Math.abs(position - to) < precision) {
      onUpdate?.(to);
      onComplete?.();
      return;
    }

    rafId = requestAnimationFrame(step);
  }

  rafId = requestAnimationFrame(step);
  return () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}

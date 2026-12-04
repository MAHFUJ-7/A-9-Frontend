/**
 * AmbientBackdrop
 *
 * A fixed, purely-CSS atmosphere behind every non-home page. Nothing here
 * hydrates — the whole scene is one server-rendered tree with animations
 * driven by CSS keyframes, so it costs no JavaScript.
 *
 * Back to front: vignette, three drifting aurora orbs, a slow light sweep,
 * film grain, then a veil that
 * keeps the reading column calm.
 *
 * Colours come from palette tokens, so the scene re-tints with the theme.
 * Motion is switched off under prefers-reduced-motion.
 */
export default function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="ambient-scene">
      <div className="ambient-base" />
      <div className="ambient-blob ambient-blob--a" />
      <div className="ambient-blob ambient-blob--b" />
      <div className="ambient-blob ambient-blob--c" />
      <div className="ambient-sheen" />
      <div className="ambient-grain" />
      <div className="ambient-veil" />
    </div>
  );
}

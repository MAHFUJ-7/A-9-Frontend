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

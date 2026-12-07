// The willow grove at dusk behind every inner page, with a few
// fireflies drifting in the trees.
const FIREFLIES = [
  [72, 22], [84, 40], [58, 62], [91, 70], [66, 34], [78, 56], [95, 28],
] as const;

export function Grove() {
  return (
    <div className="grove" aria-hidden="true">
      {FIREFLIES.map(([x, y], i) => (
        <span
          key={i}
          className="grove-firefly"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -1.3}s` }}
        />
      ))}
    </div>
  );
}

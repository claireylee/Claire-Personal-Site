// Text wrapped in [square brackets] in content.ts is a note to fill in.
// It renders as a dashed "to fill in" note so it's easy to spot, and
// normal text renders as-is.
export function Fill({ text }: { text?: string }) {
  if (!text) return null;
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <span key={i} className="fill-note" title="To fill in">
            {part.slice(1, -1) || "to fill in"}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

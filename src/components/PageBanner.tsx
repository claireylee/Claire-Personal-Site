import { Grove } from "@/components/Grove";

// Room number and title, set over the grove.
export function PageBanner({
  title,
  kicker,
  id,
}: {
  title: string;
  kicker?: string;
  id: string;
}) {
  return (
    <>
      <Grove />
      <header className="room-head">
        {kicker && <p className="room-number">{kicker}</p>}
        <h1 id={id}>{title}</h1>
      </header>
    </>
  );
}

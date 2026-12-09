import type { CSSProperties } from "react";
import { hobbies } from "@/data/content";
import { Fill } from "@/components/Fill";
import { PageBanner } from "@/components/PageBanner";

// Sheer panels hung from the willow branches. Hover one (or tab to it)
// and a beam of light comes down through it, showing what's on it.
export function Hobbies() {
  return (
    <section className="room" aria-labelledby="hobbies-heading">
      <PageBanner id="hobbies-heading" kicker="ROOM 03" title={hobbies.heading} />
      <p className="room-intro">{hobbies.intro}</p>

      <ul className="veils">
        {hobbies.items.map((item, i) => (
          <li key={i} style={{ "--i": i } as CSSProperties}>
            <div className="veil" tabIndex={0}>
              <span className="veil-cord" aria-hidden="true" />
              <span className="veil-beam" aria-hidden="true" />
              <span className="veil-cloth" aria-hidden="true" />
              <span className="veil-floor" aria-hidden="true" />
              <div className="veil-text">
                <p className="veil-specimen">
                  <Fill text={item.specimen} />
                </p>
                <p>
                  <Fill text={item.description} />
                </p>
              </div>
              <p className="veil-label">
                <span>{String(i + 1).padStart(2, "0")}</span> <Fill text={item.title} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { hobbies } from "@/data/content";
import { Fill } from "@/components/Fill";
import { PageBanner } from "@/components/PageBanner";

// A cabinet of curiosities: each hobby is a specimen drawer that slides
// open on hover (or keyboard focus).
export function Hobbies() {
  return (
    <section className="page" aria-labelledby="hobbies-heading">
      <PageBanner id="hobbies-heading" kicker="cabinet of curiosities" title={hobbies.heading} />
      <p className="page-intro">{hobbies.intro}</p>

      <ul className="cabinet">
        {hobbies.items.map((item, i) => (
          <li key={item.title}>
            <div className="drawer" tabIndex={0}>
              <div className="drawer-front">
                <span className="drawer-label">
                  <span className="drawer-no">No. {i + 1}</span>
                  <Fill text={item.title} />
                </span>
                <span className="drawer-knob" aria-hidden="true" />
              </div>
              <div className="drawer-inside">
                <span className="drawer-specimen" aria-hidden="true">
                  {item.emoji.startsWith("[") ? "✦" : item.emoji}
                </span>
                <p className="drawer-latin">
                  <Fill text={item.specimen} />
                </p>
                <p>
                  <Fill text={item.description} />
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

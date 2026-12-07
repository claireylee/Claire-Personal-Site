import { about } from "@/data/content";
import { Fill } from "@/components/Fill";
import { PageBanner } from "@/components/PageBanner";

// The statement is on a sheer screen strung up between the willows,
// with small placards set out on the grass below.
export function About() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <section className="room" aria-labelledby="about-heading">
      <PageBanner id="about-heading" kicker="ROOM 01" title={about.heading} />

      <div className="sheer-hang">
        <span className="cord cord-left" aria-hidden="true" />
        <span className="cord cord-right" aria-hidden="true" />
        <div className="sheer">
          <p className="sheer-lead">
            <Fill text={lead} />
          </p>
          {rest.map((paragraph, i) => (
            <p key={i}>
              <Fill text={paragraph} />
            </p>
          ))}
        </div>
      </div>

      <div className="placards">
        <section aria-labelledby="currently-heading">
          <h2 id="currently-heading">CURRENTLY</h2>
          <dl>
            {about.currently.map((item) => (
              <div key={item.label}>
                <dt>{item.label.toLowerCase()}</dt>
                <dd>
                  <Fill text={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="materials-heading">
          <h2 id="materials-heading">MATERIALS</h2>
          <p>{about.skills.join(", ")}</p>
        </section>
      </div>
    </section>
  );
}

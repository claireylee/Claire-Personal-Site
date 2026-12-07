import type { CSSProperties } from "react";
import { about } from "@/data/content";
import { Fill } from "@/components/Fill";
import { PageBanner } from "@/components/PageBanner";

export function About() {
  return (
    <section className="page" aria-labelledby="about-heading">
      <PageBanner id="about-heading" kicker={about.intro} title={about.heading} />

      <div className="about-body">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>
            <Fill text={paragraph} />
          </p>
        ))}
      </div>

      <h2 className="page-subhead">Currently</h2>
      <dl className="currently">
        {about.currently.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              <Fill text={item.value} />
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="page-subhead">Things I work with</h2>
      <ul className="leaf-skills">
        {about.skills.map((skill, i) => (
          <li key={skill} style={{ "--i": i } as CSSProperties}>
            <span className="leaf-skill-leaf" aria-hidden="true" />
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

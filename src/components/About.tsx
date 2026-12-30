import { about } from "@/data/content";
import { Fill } from "@/components/Fill";

// A few plain paragraphs on cream paper, in the same type as the home page.
export function About() {
  return (
    <section className="paper-page" aria-labelledby="about-heading">
      <h1 id="about-heading" className="sr-only">
        {about.heading}
      </h1>
      <div className="paper-prose">
        {about.paragraphs.map((paragraph, i) => (
          <p key={i}>
            <Fill text={paragraph} />
          </p>
        ))}
      </div>
    </section>
  );
}

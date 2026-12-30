import { hobbies } from "@/data/content";
import { Fill } from "@/components/Fill";

// A few hobbies, each a name and a short paragraph.
export function Hobbies() {
  return (
    <section className="paper-page" aria-labelledby="hobbies-heading">
      <h1 id="hobbies-heading" className="sr-only">
        {hobbies.heading}
      </h1>
      <div className="paper-list">
        {hobbies.items
          .filter((item) => "title" in item && item.title)
          .map((item, i) => (
          <article key={i} className="paper-entry">
            <h2>
              <Fill text={item.title} />
            </h2>
            <div className="paper-prose">
              <p>
                <Fill text={item.description} />
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { projects } from "@/data/content";
import { Fill } from "@/components/Fill";

// Each project as a short piece of writing on cream paper: the title,
// a small line of facts, then a few plain paragraphs.
export function Work() {
  return (
    <section className="paper-page" aria-labelledby="work-heading">
      <h1 id="work-heading" className="sr-only">
        Projects
      </h1>
      <div className="paper-list">
        {projects.map((project) => (
          <article key={project.slug} className="paper-entry" aria-labelledby={`p-${project.slug}`}>
            <h2 id={`p-${project.slug}`}>{project.title}</h2>
            <p className="paper-meta">
              {project.year} · {project.role} · {project.stack.join(", ")}
            </p>
            <div className="paper-prose">
              <p>
                <Fill text={project.tagline} />.
              </p>
              {"problem" in project && project.problem && (
                <p>
                  <Fill text={project.problem} />
                </p>
              )}
              {"built" in project && project.built && (
                <p>
                  <Fill text={project.built} />
                </p>
              )}
              {"decision" in project && project.decision && (
                <p>
                  <Fill text={project.decision} />
                </p>
              )}
              {"outcome" in project && project.outcome && (
                <p>
                  <Fill text={project.outcome} />
                </p>
              )}
            </div>
            <p className="paper-links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

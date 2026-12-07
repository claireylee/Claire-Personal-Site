import { projects } from "@/data/content";
import { Fill } from "@/components/Fill";
import { PageBanner } from "@/components/PageBanner";

// Projects as entries in a naturalist's field notebook.
export function Work() {
  return (
    <section className="page" aria-labelledby="work-heading">
      <PageBanner id="work-heading" kicker="field notebook" title="Projects" />
      <p className="page-intro">
        A few things I&apos;ve built, written up the way I&apos;d explain them
        to a teammate: the problem, what I made, one decision, and how it went.
      </p>

      <ol className="notebook">
        {projects.map((project, i) => (
          <li key={project.slug} className="notebook-entry" id={project.slug}>
            <article aria-labelledby={`${project.slug}-title`}>
              <header className="entry-head">
                <span className="entry-number" aria-hidden="true">
                  No. {String(i + 1).padStart(2, "0")}
                </span>
                <h2 id={`${project.slug}-title`}>{project.title}</h2>
                <p className="entry-tagline">{project.tagline}</p>
                <p className="entry-meta">
                  {project.year} · {project.role}
                </p>
              </header>

              <dl className="entry-notes">
                <div>
                  <dt>The problem</dt>
                  <dd>
                    <Fill text={project.problem} />
                  </dd>
                </div>
                <div>
                  <dt>What I built</dt>
                  <dd>
                    <Fill text={project.built} />
                  </dd>
                </div>
                <div>
                  <dt>A decision I made</dt>
                  <dd>
                    <Fill text={project.decision} />
                  </dd>
                </div>
                <div>
                  <dt>How it went</dt>
                  <dd>
                    <Fill text={project.outcome} />
                  </dd>
                </div>
              </dl>

              <footer className="entry-foot">
                <ul className="entry-stack" aria-label="Built with">
                  {project.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <ul className="entry-links">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </footer>

              {/* a pressed willow leaf in the corner of each page */}
              <span className="entry-leaf" aria-hidden="true" />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

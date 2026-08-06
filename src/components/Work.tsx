import { projects } from "@/data/content";

export function Work() {
  return (
    <section className="section page-section" aria-labelledby="work-heading">
      <h1 id="work-heading">Work</h1>
      <p className="section-intro">
        Selected projects. Replace these with case studies that show problem →
        approach → outcome.
      </p>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.slug} className="project-item">
            <a href={project.href} className="project-link">
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <p className="meta">
                {project.role} · {project.stack.join(" · ")}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

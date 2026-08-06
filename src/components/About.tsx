import { about } from "@/data/content";

export function About() {
  return (
    <section className="section page-section" aria-labelledby="about-heading">
      <h1 id="about-heading">{about.heading}</h1>
      <div className="about-body">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <ul className="skill-list" aria-label="Skills">
        {about.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

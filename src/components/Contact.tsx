import { contact, site } from "@/data/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="section"
      aria-labelledby="contact-heading"
    >
      <h2 id="contact-heading">{contact.heading}</h2>
      <p className="section-intro">{contact.body}</p>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <ul className="link-list">
        <li>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  );
}

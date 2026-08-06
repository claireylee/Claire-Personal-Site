import Link from "next/link";
import { site, welcome } from "@/data/content";

export function Welcome() {
  return (
    <section className="welcome-hero" aria-labelledby="welcome-heading">
      <p className="welcome-name">{site.name}</p>

      <h1 id="welcome-heading" className="welcome-title">
        {welcome.heading}
      </h1>

      <nav className="welcome-stars" aria-label="Primary">
        {welcome.stars.map((star) => (
          <Link
            key={star.href}
            href={star.href}
            className={`welcome-star welcome-star--${star.corner}`}
          >
            <svg
              className="welcome-star-shape"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <polygon points="50,2 61,36 97,36 68,57 79,93 50,71 21,93 32,57 3,36 39,36" />
            </svg>
            <span className="welcome-star-label">{star.label}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}

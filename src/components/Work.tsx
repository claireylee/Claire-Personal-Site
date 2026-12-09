"use client";

import { useState, type CSSProperties } from "react";
import { projects } from "@/data/content";
import { Fill } from "@/components/Fill";
import { PageBanner } from "@/components/PageBanner";

// A CRT on a plinth out on the riverbank, with a museum card beside it.
// One project at a time; the row underneath flips between them.
export function Work() {
  const [current, setCurrent] = useState(0);
  const project = projects[current];
  const total = String(projects.length).padStart(2, "0");

  return (
    <section className="room" aria-labelledby="work-heading">
      <PageBanner id="work-heading" kicker="ROOM 02" title="Projects" />
      <p className="room-intro">
        Set out along the bank. Each label covers the problem, what I made,
        one decision, and how it went.
      </p>

      <div className="exhibit" key={project.slug}>
        <div
          className="tv-stand"
          aria-hidden="true"
          style={{ "--hue": `${current * 55}deg` } as CSSProperties}
        >
          <div className="crt">
            <div className="crt-screen">
              <b>{project.title}</b>
              <i>{project.tagline}</i>
            </div>
            <span className="crt-brand">CLAIRE</span>
          </div>
          <div className="plinth" />
          <span className="light-pool" />
        </div>

        <article className="museum-card" aria-labelledby="project-title" aria-live="polite">
          <p className="card-number">
            {String(current + 1).padStart(2, "0")} / {total}
          </p>
          <h2 id="project-title">{project.title}</h2>
          <p className="card-meta">
            {project.year} · {project.role}
            <br />
            {project.stack.join(", ")}
          </p>
          <dl>
            <dt>The problem</dt>
            <dd>
              <Fill text={project.problem} />
            </dd>
            <dt>What I built</dt>
            <dd>
              <Fill text={project.built} />
            </dd>
            <dt>A decision</dt>
            <dd>
              <Fill text={project.decision} />
            </dd>
            <dt>How it went</dt>
            <dd>
              <Fill text={project.outcome} />
            </dd>
          </dl>
          <ul className="card-links">
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <nav className="exhibit-picker" aria-label="Choose a project">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className={i === current ? "is-on" : undefined}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            <span aria-hidden="true">{i === current ? "●" : "○"}</span> {p.title.toLowerCase()}
          </button>
        ))}
      </nav>
    </section>
  );
}

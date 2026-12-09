"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/data/content";
import { PageBanner } from "@/components/PageBanner";

// The note opens the visitor's own email app with their message filled
// in (no server needed); then a paper boat carries it off down the river.
export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`A note from ${name || "the river"}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="room" aria-labelledby="contact-heading">
      <PageBanner id="contact-heading" kicker="ROOM 04" title={contact.heading} />
      <p className="room-intro">{contact.body}</p>

      <div className="contact-layout">
        {!sent ? (
          <form className="note-card" onSubmit={handleSubmit}>
            <label>
              <span>your name</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              <span>your note</span>
              <textarea name="message" rows={4} required />
            </label>
            <button type="submit">set it afloat →</button>
          </form>
        ) : (
          <div className="note-card note-sent" role="status">
            <p>{contact.sentMessage}</p>
            <button type="button" onClick={() => setSent(false)}>
              write another
            </button>
          </div>
        )}

        <aside className="elsewhere" aria-labelledby="elsewhere-heading">
          <h2 id="elsewhere-heading">ELSEWHERE</h2>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </p>
          <p>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </p>
        </aside>
      </div>

      {/* light on the water, and the boat that carries the note */}
      <div className="water-light" aria-hidden="true" />
      <span className={`paper-boat${sent ? " is-sailing" : ""}`} aria-hidden="true" />
    </section>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/data/content";
import { PageBanner } from "@/components/PageBanner";

// The note opens the visitor's own email app with their message filled
// in (no server needed), then folds into a paper boat and floats away.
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
    <section className="page" aria-labelledby="contact-heading">
      <PageBanner id="contact-heading" kicker="say hello" title={contact.heading} />
      <p className="page-intro">{contact.body}</p>

      <div className="river-note-wrap">
        {!sent ? (
          <form className="river-note" onSubmit={handleSubmit}>
            <label>
              <span>Your name</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Your note</span>
              <textarea name="message" rows={5} required />
            </label>
            <button type="submit">Send it down the river →</button>
          </form>
        ) : (
          <div className="river-sent" role="status">
            <span className="paper-boat" aria-hidden="true" />
            <p>{contact.sentMessage}</p>
            <button type="button" className="text-button" onClick={() => setSent(false)}>
              write another
            </button>
          </div>
        )}
        <div className="river-strip" aria-hidden="true" />
      </div>

      <ul className="contact-links">
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </li>
        <li>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </li>
      </ul>
    </section>
  );
}

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { welcome } from "@/data/content";

const HEADING_DELAY_MS = 350;
const SHAKE_CTA_DELAY_MS = HEADING_DELAY_MS + 1300;
const SHAKE_ANIMATION_MS = 550;
// The critters are hidden while the new willow scene is being set up;
// flip this back on once they've been placed in it.
const SHOW_CRITTERS = false;
// Extra fireflies that drift around for atmosphere (not links).
// u/v are spots in the photo (0-1 across and down); size is 1 or 2.
const AMBIENT_FIREFLIES = [
  { u: 0.06, v: 0.3, size: 1 },
  { u: 0.12, v: 0.58, size: 2 },
  { u: 0.21, v: 0.24, size: 1 },
  { u: 0.27, v: 0.66, size: 1 },
  { u: 0.36, v: 0.32, size: 2 },
  { u: 0.42, v: 0.6, size: 1 },
  { u: 0.52, v: 0.2, size: 1 },
  { u: 0.58, v: 0.62, size: 2 },
  { u: 0.66, v: 0.36, size: 1 },
  { u: 0.73, v: 0.52, size: 1 },
  { u: 0.81, v: 0.27, size: 2 },
  { u: 0.88, v: 0.46, size: 1 },
  { u: 0.94, v: 0.33, size: 1 },
  { u: 0.31, v: 0.46, size: 1 },
] as const;

const { critters } = welcome;
type CritterId = (typeof critters)[number]["id"];

// The little symbol that floats where each critter is hiding.
function CritterHintIcon({ id }: { id: CritterId }) {
  switch (id) {
    case "bird":
      return (
        <span className="welcome-notes">
          <span>♪</span>
          <span>♫</span>
          <span>♪</span>
        </span>
      );
    case "fawn":
      return (
        <span className="welcome-zzz">
          <span>z</span>
          <span>z</span>
          <span>z</span>
        </span>
      );
    case "leafbug":
      return (
        <span className="welcome-eyes">
          <span />
          <span />
        </span>
      );
    case "snail":
      return <span className="welcome-trail" />;
    case "ladybug":
      return <span className="welcome-sparkle">✦</span>;
    default:
      return null;
  }
}

export function Welcome() {
  const [showHeading, setShowHeading] = useState(false);
  const [showShakeCta, setShowShakeCta] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  // once the willows have been shaken, the fireflies come out
  const [firefliesOut, setFirefliesOut] = useState(false);
  const [hasShaken, setHasShaken] = useState(false);
  // how many times each critter has been clicked (0 = still hidden)
  const [critterClicks, setCritterClicks] = useState<Partial<Record<CritterId, number>>>({});

  useEffect(() => {
    const headingTimer = setTimeout(() => setShowHeading(true), HEADING_DELAY_MS);
    const shakeCtaTimer = setTimeout(() => setShowShakeCta(true), SHAKE_CTA_DELAY_MS);

    return () => {
      clearTimeout(headingTimer);
      clearTimeout(shakeCtaTimer);
    };
  }, []);

  function handleShake() {
    setIsShaking(true);
    setFirefliesOut(true);
    setHasShaken(true);
    setTimeout(() => setIsShaking(false), SHAKE_ANIMATION_MS);
  }

  function handleCritter(id: CritterId) {
    setCritterClicks((clicks) => ({ ...clicks, [id]: (clicks[id] ?? 0) + 1 }));
  }

  return (
    <section
      className={`welcome-hero${isShaking ? " is-shaking" : ""}${firefliesOut ? " is-dusk" : ""}`}
      aria-labelledby="welcome-heading"
    >
      {/* Background plate and tree are separate layers so only the tree moves. */}
      <div className="welcome-scene" aria-hidden="true">
        <div className="welcome-scene-bg" />
        <div className="welcome-scene-tree" />
      </div>

      <h1
        id="welcome-heading"
        className={`welcome-heading${showHeading ? " is-visible" : ""}`}
      >
        {welcome.heading}
      </h1>

      <button
        type="button"
        className={`welcome-shake-cta${showShakeCta ? " is-visible" : ""}${hasShaken ? " has-shaken" : ""}`}
        onClick={handleShake}
      >
        {welcome.shakeCta}
      </button>

      {/* Hidden critters: each hint reveals one, and clicking it again pokes it. */}
      {SHOW_CRITTERS &&
        critters.map((critter) => {
        const clicks = critterClicks[critter.id] ?? 0;
        const revealed = clicks > 0;
        return (
          <button
            key={critter.id}
            type="button"
            className={`welcome-critter welcome-critter--${critter.id}${showShakeCta ? " is-visible" : ""}${revealed ? " is-revealed" : ""}`}
            onClick={() => handleCritter(critter.id)}
            tabIndex={showShakeCta ? 0 : -1}
            aria-hidden={!showShakeCta}
            aria-label={revealed ? critter.revealedLabel : critter.label}
          >
            {/* a new key on each click replays the critter's animation */}
            <span
              key={clicks}
              className={`welcome-critter-img${clicks > 1 ? " is-poked" : ""}`}
              aria-hidden="true"
            />
            <span className="welcome-critter-hint" aria-hidden="true">
              <CritterHintIcon id={critter.id} />
              <span className="welcome-critter-label">{critter.hint}</span>
            </span>
          </button>
        );
      })}

      {/* Fireflies: a swarm for atmosphere, plus four that are links. */}
      <div
        className={`welcome-fireflies${firefliesOut ? " is-out" : ""}`}
        aria-hidden="true"
      >
        {AMBIENT_FIREFLIES.map((fly, i) => (
          <span
            key={i}
            className={`welcome-firefly-ambient welcome-firefly-ambient--${fly.size}`}
            style={
              {
                "--u": fly.u,
                "--v": fly.v,
                "--i": i,
              } as CSSProperties
            }
          >
            <span className="welcome-firefly-light" />
          </span>
        ))}
      </div>

      <nav className="welcome-firefly-links" aria-label="Pages">
        {welcome.fireflies.map((fly, i) => (
          <Link
            key={fly.href}
            href={fly.href}
            className={`welcome-firefly${firefliesOut ? " is-out" : ""}`}
            style={{ "--i": i } as CSSProperties}
            tabIndex={firefliesOut ? 0 : -1}
            aria-hidden={!firefliesOut}
          >
            <span className="welcome-firefly-light" aria-hidden="true">
              <span className="welcome-firefly-glint" />
            </span>
            <span className="welcome-firefly-label">{fly.label}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}

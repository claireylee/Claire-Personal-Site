"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { welcome } from "@/data/content";

const HEADING_DELAY_MS = 350;
const SHAKE_CTA_DELAY_MS = HEADING_DELAY_MS + 1300;
const SHAKE_ANIMATION_MS = 550;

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
    case "mantis":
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
  }
}

export function Welcome() {
  const [showHeading, setShowHeading] = useState(false);
  const [showShakeCta, setShowShakeCta] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [applesDropped, setApplesDropped] = useState(false);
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
    setApplesDropped(true);
    setHasShaken(true);
    setTimeout(() => setIsShaking(false), SHAKE_ANIMATION_MS);
  }

  function handleCritter(id: CritterId) {
    setCritterClicks((clicks) => ({ ...clicks, [id]: (clicks[id] ?? 0) + 1 }));
  }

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
    case "mantis":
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
  }
}

export function Welcome() {
  const [showHeading, setShowHeading] = useState(false);
  const [showShakeCta, setShowShakeCta] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [applesDropped, setApplesDropped] = useState(false);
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
    setApplesDropped(true);
    setHasShaken(true);
    setTimeout(() => setIsShaking(false), SHAKE_ANIMATION_MS);
  }

  function handleBird() {
    if (birdState === "swooping") return;
    // a new key restarts the swoop animation from the start
    setBirdSwoops((n) => n + 1);
    setBirdState("swooping");
    setTimeout(() => setBirdState("gliding"), BIRD_SWOOP_MS);
  }

  function handleFawn() {
    if (!fawnRevealed) {
      setFawnRevealed(true);
      return;
    }
    setFawnNudged(true);
    setTimeout(() => setFawnNudged(false), FAWN_NUDGE_MS);
  }

  return (
    <section
      className={`welcome-hero${isShaking ? " is-shaking" : ""}`}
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

      {critters.map((critter) => {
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

      <div className="welcome-apples">
        {welcome.apples.map((apple) => (
          <Link
            key={apple.href}
            href={apple.href}
            className={`welcome-apple${applesDropped ? " is-dropped" : ""}`}
            tabIndex={applesDropped ? 0 : -1}
            aria-hidden={!applesDropped}
          >
            <span className="welcome-apple-dot" aria-hidden="true" />
            <span className="welcome-apple-label">{apple.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

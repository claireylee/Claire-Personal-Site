"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { welcome } from "@/data/content";

const HEADING_DELAY_MS = 350;
const SHAKE_CTA_DELAY_MS = HEADING_DELAY_MS + 1300;
const SHAKE_ANIMATION_MS = 550;
// The sky and grass hints appear a moment after the apples land.
const CRITTER_HINT_DELAY_MS = 1600;
const BIRD_SWOOP_MS = 2600;
const FAWN_NUDGE_MS = 700;

const { critters } = welcome;

export function Welcome() {
  const [showHeading, setShowHeading] = useState(false);
  const [showShakeCta, setShowShakeCta] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [applesDropped, setApplesDropped] = useState(false);
  const [hasShaken, setHasShaken] = useState(false);
  const [showCritterHints, setShowCritterHints] = useState(false);
  const [birdState, setBirdState] = useState<"hidden" | "swooping" | "gliding">("hidden");
  const [birdSwoops, setBirdSwoops] = useState(0);
  const [fawnRevealed, setFawnRevealed] = useState(false);
  const [fawnNudged, setFawnNudged] = useState(false);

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
    if (!hasShaken) {
      setTimeout(() => setShowCritterHints(true), CRITTER_HINT_DELAY_MS);
    }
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

      {/* Sky: musical notes hint at a hidden swallow. */}
      <button
        type="button"
        className={`welcome-critter welcome-critter--bird${showCritterHints ? " is-visible" : ""} is-${birdState}`}
        onClick={handleBird}
        tabIndex={showCritterHints ? 0 : -1}
        aria-hidden={!showCritterHints}
        aria-label={birdState === "hidden" ? critters.birdLabel : critters.birdAgainLabel}
      >
        <span className="welcome-critter-hint" aria-hidden="true">
          <span className="welcome-notes">
            <span>♪</span>
            <span>♫</span>
            <span>♪</span>
          </span>
          <span className="welcome-critter-label">{critters.birdHint}</span>
        </span>
        <span key={birdSwoops} className="welcome-bird-flight" aria-hidden="true">
          <span className="welcome-bird-img" />
        </span>
      </button>

      {/* Grass: floating z's hint at a napping fawn. */}
      <button
        type="button"
        className={`welcome-critter welcome-critter--fawn${showCritterHints ? " is-visible" : ""}${fawnRevealed ? " is-revealed" : ""}${fawnNudged ? " is-nudged" : ""}`}
        onClick={handleFawn}
        tabIndex={showCritterHints ? 0 : -1}
        aria-hidden={!showCritterHints}
        aria-label={fawnRevealed ? critters.fawnAgainLabel : critters.fawnLabel}
      >
        <span className="welcome-fawn-img" aria-hidden="true" />
        <span className="welcome-critter-hint" aria-hidden="true">
          <span className="welcome-zzz">
            <span>z</span>
            <span>z</span>
            <span>z</span>
          </span>
          <span className="welcome-critter-label">{critters.fawnHint}</span>
        </span>
      </button>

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

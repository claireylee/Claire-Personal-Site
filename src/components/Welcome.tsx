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
// Nothing falls on a shake for now, while we decide what should.
const SHOW_DROPS = false;
// Extra leaves that flutter down on every shake (just for show).
const FLURRY = [
  { id: 1, u: 0.22, v: 0.3, img: "leaf-long", delay: 0 },
  { id: 2, u: 0.48, v: 0.22, img: "leaf-oak", delay: 0.15 },
  { id: 3, u: 0.63, v: 0.35, img: "leaf-serrated", delay: 0.3 },
  { id: 4, u: 0.4, v: 0.4, img: "leaf-serrated", delay: 0.45 },
  { id: 5, u: 0.56, v: 0.15, img: "leaf-long", delay: 0.6 },
  { id: 6, u: 0.78, v: 0.28, img: "leaf-oak", delay: 0.25 },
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
  const [dropsFallen, setDropsFallen] = useState(false);
  // bumps on each shake so the leaf flurry replays
  const [shakeCount, setShakeCount] = useState(0);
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
    setDropsFallen(true);
    setShakeCount((n) => n + 1);
    setHasShaken(true);
    setTimeout(() => setIsShaking(false), SHAKE_ANIMATION_MS);
  }

  function handleCritter(id: CritterId) {
    setCritterClicks((clicks) => ({ ...clicks, [id]: (clicks[id] ?? 0) + 1 }));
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

      {/* A few leaves flutter down with every shake. */}
      <div className="welcome-flurry" aria-hidden="true">
        {SHOW_DROPS &&
          shakeCount > 0 &&
          FLURRY.map((leaf) => (
            <span
              key={`${shakeCount}-${leaf.id}`}
              className="welcome-flurry-leaf"
              style={
                {
                  "--u": leaf.u,
                  "--v": leaf.v,
                  "--delay": `${leaf.delay}s`,
                  backgroundImage: `url("/${leaf.img}.webp")`,
                } as CSSProperties
              }
            />
          ))}
      </div>

      <div className="welcome-drops">
        {welcome.drops.map((drop) => (
          <Link
            key={drop.href}
            href={drop.href}
            className={`welcome-drop welcome-drop--${drop.kind}${SHOW_DROPS && dropsFallen ? " is-dropped" : ""}`}
            tabIndex={SHOW_DROPS && dropsFallen ? 0 : -1}
            aria-hidden={!(SHOW_DROPS && dropsFallen)}
          >
            <span className="welcome-drop-img" aria-hidden="true" />
            <span className="welcome-drop-label">{drop.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

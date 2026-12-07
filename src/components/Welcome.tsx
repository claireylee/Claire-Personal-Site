"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { welcome } from "@/data/content";

const HEADING_DELAY_MS = 350;
const SHAKE_CTA_DELAY_MS = HEADING_DELAY_MS + 1300;
const SHAKE_ANIMATION_MS = 550;
// Critters that have been placed in the willow scene so far. The rest
// stay hidden until they get a spot here.
const ENABLED_CRITTERS: readonly string[] = ["fish"];

// The school of fish: each one's depth offset and timing.
const FISH = [
  { y: "-1.6rem", delay: "0s", size: 1 },
  { y: "0.9rem", delay: "-1.6s", size: 0.85 },
  { y: "-0.3rem", delay: "-3.4s", size: 0.7 },
  { y: "2.1rem", delay: "-5.1s", size: 0.95 },
  { y: "-2.6rem", delay: "-6.6s", size: 0.65 },
  { y: "1.5rem", delay: "-7.9s", size: 0.75 },
  { y: "0.2rem", delay: "-2.5s", size: 0.6 },
] as const;
// Extra leaves that flutter down on every shake (just for show).
// u = where across the photo it falls (0-1), v0/v = start and landing
// height in the photo, r = how it's tilted when it lands.
const FALLING_LEAVES = [
  { u: 0.08, v0: 0.12, v: 0.6, r: 70, silver: false },
  { u: 0.2, v0: 0.05, v: 0.74, r: -40, silver: true },
  { u: 0.27, v0: 0.18, v: 0.58, r: 110, silver: false },
  { u: 0.36, v0: 0.08, v: 0.76, r: -75, silver: false },
  { u: 0.45, v0: 0.2, v: 0.7, r: 30, silver: true },
  { u: 0.55, v0: 0.1, v: 0.8, r: -100, silver: false },
  { u: 0.63, v0: 0.22, v: 0.84, r: 55, silver: false },
  { u: 0.71, v0: 0.06, v: 0.9, r: -20, silver: true },
  { u: 0.8, v0: 0.15, v: 0.82, r: 85, silver: false },
  { u: 0.9, v0: 0.09, v: 0.93, r: -60, silver: false },
] as const;

// Where the four link leaves start up in the willows and land on the bank.
const LINK_LEAVES = [
  { v0: 0.14, r: -58, silver: false },
  { v0: 0.08, r: 64, silver: true },
  { v0: 0.18, r: -30, silver: false },
  { v0: 0.1, r: 48, silver: false },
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
    case "fish":
      return (
        <span className="welcome-bubbles">
          {Array.from({ length: 8 }, (_, b) => (
            <span key={b} />
          ))}
        </span>
      );
    default:
      return null;
  }
}

export function Welcome() {
  const [showHeading, setShowHeading] = useState(false);
  const [showShakeCta, setShowShakeCta] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  // once the willows have been shaken, the link leaves are on the ground
  const [leavesFallen, setLeavesFallen] = useState(false);
  // bumps on each shake so the extra leaves fall again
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
    setLeavesFallen(true);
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
      {critters
        .filter((critter) => ENABLED_CRITTERS.includes(critter.id))
        .map((critter) => {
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
            >
              {critter.id === "fish" &&
                FISH.map((fish, f) => (
                  <span
                    key={f}
                    className="welcome-fish"
                    style={
                      {
                        "--fy": fish.y,
                        "--fd": fish.delay,
                        "--fs": fish.size,
                        "--f": f,
                      } as CSSProperties
                    }
                  >
                    <span className="welcome-fish-body" />
                  </span>
                ))}
            </span>
            <span className="welcome-critter-hint" aria-hidden="true">
              <CritterHintIcon id={critter.id} />
              <span className="welcome-critter-label">{critter.hint}</span>
            </span>
          </button>
        );
      })}

      {/* Extra leaves flutter down with every shake. */}
      <div className="welcome-falling-leaves" aria-hidden="true">
        {shakeCount > 0 &&
          FALLING_LEAVES.map((leaf, i) => (
            <span
              key={`${shakeCount}-${i}`}
              className={`welcome-leaf welcome-leaf--falling${leaf.silver ? " is-silver" : ""}`}
              style={
                {
                  "--u": leaf.u,
                  "--v0": leaf.v0,
                  "--v": leaf.v,
                  "--r": `${leaf.r}deg`,
                  "--i": i,
                } as CSSProperties
              }
            />
          ))}
      </div>

      <nav className="welcome-leaf-links" aria-label="Pages">
        {welcome.leaves.map((link, i) => {
          const leaf = LINK_LEAVES[i % LINK_LEAVES.length];
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`welcome-leaf-link${leavesFallen ? " is-fallen" : ""}`}
              style={
                {
                  "--v0": leaf.v0,
                  "--r": `${leaf.r}deg`,
                  "--i": i,
                } as CSSProperties
              }
              tabIndex={leavesFallen ? 0 : -1}
              aria-hidden={!leavesFallen}
            >
              <span
                className={`welcome-leaf${leaf.silver ? " is-silver" : ""}`}
                aria-hidden="true"
              />
              <span className="welcome-leaf-label">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </section>
  );
}

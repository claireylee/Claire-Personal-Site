"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { welcome } from "@/data/content";

const HEADING_DELAY_MS = 350;
const SHAKE_CTA_DELAY_MS = HEADING_DELAY_MS + 1300;
const SHAKE_ANIMATION_MS = 550;
// Critters that have been placed in the willow scene so far. The rest
// stay hidden until they get a spot here.
const ENABLED_CRITTERS: readonly string[] = ["fish", "bird", "fawn"];

// Critters made of more than one animal. Each part is pinned to its own
// spot in the photo (set in the CSS for its class).
const CRITTER_PARTS: Partial<Record<string, readonly string[]>> = {
  bird: ["beeeater"],
  fawn: ["fawn-a"],
};

// Fish spread through the whole river. u/v = where each one swims in the
// photo (0-1 across and down), range = how far it swims each way (rem).
const FISH = [
  { u: 0.24, v: 0.95, range: 3.5, size: 0.7, delay: "0s" },
  { u: 0.37, v: 0.885, range: 6, size: 0.85, delay: "-1.6s" },
  { u: 0.5, v: 0.93, range: 7, size: 1, delay: "-3.4s" },
  { u: 0.6, v: 0.84, range: 6, size: 0.9, delay: "-5.1s" },
  { u: 0.58, v: 0.975, range: 5, size: 0.75, delay: "-6.6s" },
  { u: 0.72, v: 0.95, range: 7, size: 1, delay: "-7.9s" },
  { u: 0.79, v: 0.75, range: 6, size: 0.8, delay: "-2.5s" },
  { u: 0.86, v: 0.97, range: 5, size: 0.7, delay: "-4.2s" },
  { u: 0.9, v: 0.86, range: 6, size: 0.95, delay: "-0.8s" },
  { u: 0.75, v: 0.64, range: 4, size: 0.55, delay: "-5.8s" },
  { u: 0.94, v: 0.64, range: 3.5, size: 0.6, delay: "-3s" },
] as const;

// Extra bubble clusters dotted around the river (u/v in the photo).
const BUBBLE_SPOTS = [
  { u: 0.29, v: 0.93 },
  { u: 0.46, v: 0.87 },
  { u: 0.63, v: 0.96 },
  { u: 0.68, v: 0.8 },
  { u: 0.86, v: 0.84 },
  { u: 0.93, v: 0.7 },
  { u: 0.71, v: 0.67 },
] as const;

function Bubbles({ count = 8 }: { count?: number }) {
  return (
    <span className="welcome-bubbles">
      {Array.from({ length: count }, (_, b) => (
        <span key={b} />
      ))}
    </span>
  );
}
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
      // a little trail of hoofprints appearing one after another
      return (
        <span className="welcome-hooves">
          <span />
          <span />
          <span />
          <span />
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
        <>
          <Bubbles />
          {BUBBLE_SPOTS.map((spot, i) => (
            <span
              key={i}
              className="welcome-bubbles-spot"
              style={
                {
                  "--bu": spot.u,
                  "--bv": spot.v,
                  "--bi": i,
                } as CSSProperties
              }
            >
              <Bubbles count={4} />
            </span>
          ))}
        </>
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

  const anyCritterOut = Object.values(critterClicks).some((n) => (n ?? 0) > 0);

  // everyone back into hiding: just the bubbles, notes and tracks again
  function handleCalm() {
    setCritterClicks({});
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
        className={`welcome-calm${anyCritterOut ? " is-visible" : ""}`}
        onClick={handleCalm}
        tabIndex={anyCritterOut ? 0 : -1}
        aria-hidden={!anyCritterOut}
        aria-label={welcome.calmButtonLabel}
      >
        <span aria-hidden="true">🙈</span> {welcome.calmButton}
      </button>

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
              {CRITTER_PARTS[critter.id]?.map((part) => (
                <span key={part} className={`welcome-pin welcome-part welcome-part--${part}`}>
                  <span className="welcome-part-img" />
                </span>
              ))}
              {critter.id === "fish" &&
                FISH.map((fish, f) => (
                  <span
                    key={f}
                    className="welcome-fish"
                    style={
                      {
                        "--fu": fish.u,
                        "--fv": fish.v,
                        "--range": `${fish.range}rem`,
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

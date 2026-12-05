"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { welcome } from "@/data/content";

const HEADING_DELAY_MS = 350;
const SHAKE_CTA_DELAY_MS = HEADING_DELAY_MS + 1300;
const SHAKE_ANIMATION_MS = 550;

export function Welcome() {
  const [showHeading, setShowHeading] = useState(false);
  const [showShakeCta, setShowShakeCta] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [applesDropped, setApplesDropped] = useState(false);
  const [hasShaken, setHasShaken] = useState(false);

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

"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";
import {
  FAWN_LEFT,
  TRAIL_DESKTOP,
  TRAIL_MOBILE,
} from "@/components/fawnArt";

type Layout = {
  id: string;
  viewBox: string;
  trail: { prints: number[][]; stops: number[][] };
  name: { x: number; y: number; size: number };
  email: { x: number; y: number; size: number };
  copy: { x: number; y: number };
  left: { x: number; y: number; scale: number };
  // Where each label sits relative to its stop on the trail.
  label: (stop: number[], i: number) => {
    x: number;
    y: number;
    anchor: "start" | "end";
    tick?: [number, number];
  };
};

const DESKTOP: Layout = {
  id: "desk",
  viewBox: "0 0 1440 900",
  trail: TRAIL_DESKTOP,
  name: { x: 72, y: 210, size: 76 },
  email: { x: 76, y: 252, size: 17 },
  copy: { x: 72, y: 866 },
  left: { x: 1010, y: 330, scale: 0.95 },
  label: ([x, y], i) => ({ x: x - (i === 0 ? 50 : 20), y: y - 44, anchor: "start", tick: [y - 34, y - 14] }),
};

const MOBILE: Layout = {
  id: "mob",
  viewBox: "0 0 400 860",
  trail: TRAIL_MOBILE,
  name: { x: 28, y: 165, size: 50 },
  email: { x: 30, y: 196, size: 15 },
  copy: { x: 28, y: 840 },
  left: { x: 252, y: 600, scale: 0.42 },
  label: ([x, y]) =>
    x > 200
      ? { x: x - 20, y: y + 8, anchor: "end" }
      : { x: x + 20, y: y + 8, anchor: "start" },
};

function Scene({
  layout,
  spotted,
  onToggle,
}: {
  layout: Layout;
  spotted: Record<string, boolean>;
  onToggle: (id: "left") => void;
}) {
  const { trail } = layout;
  return (
    <svg
      className={`fawn-scene fawn-scene--${layout.id}`}
      viewBox={layout.viewBox}
      preserveAspectRatio="xMidYMid meet"
    >
      <text className="fawn-name" x={layout.name.x} y={layout.name.y} fontSize={layout.name.size}>
        {site.name}
      </text>
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fawn-email"
      >
        <text x={layout.email.x} y={layout.email.y} fontSize={layout.email.size}>
          {site.email}
        </text>
      </a>

      {/* Each print is lifted from a photo of real deer tracks in dried
          mud: one mask for the shadows of the dent, one for its lit rim. */}
      <defs>
        {[0, 1, 2, 3].map((n) => (
          <g key={n}>
            <mask id={`track-shade-${layout.id}-${n}`} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
              <image href={`/track-${n}-shade.png`} width={1} height={1} preserveAspectRatio="none" />
            </mask>
            <mask id={`track-light-${layout.id}-${n}`} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
              <image href={`/track-${n}-light.png`} width={1} height={1} preserveAspectRatio="none" />
            </mask>
          </g>
        ))}
      </defs>

      <g className="fawn-prints" aria-hidden="true">
        {trail.prints.map(([x, y, r], i) => (
          <g
            key={i}
            className="fawn-print"
            transform={`translate(${x} ${y}) rotate(${r})`}
            style={{ animationDelay: `${300 + i * 70}ms` }}
          >
            <rect x={-14} y={-14} width={28} height={28} className="track-shade" mask={`url(#track-shade-${layout.id}-${i % 4})`} />
            <rect x={-14} y={-14} width={28} height={28} className="track-light" mask={`url(#track-light-${layout.id}-${i % 4})`} />
          </g>
        ))}
      </g>

      {[
        { id: "left" as const, art: FAWN_LEFT, at: layout.left, body: { x: 20, y: 150, w: 340, h: 165 } },
      ].map(({ id, art, at, body }) => {
        const key = `${layout.id}-${id}`;
        return (
          <g
            key={id}
            transform={`translate(${at.x} ${at.y}) scale(${at.scale})`}
            className={`fawn-group${spotted[id] ? " is-spotted" : ""}`}
            onClick={() => onToggle(id)}
          >
            <clipPath id={`fawn-clip-${key}`}>
              <path d={art.d} />
            </clipPath>
            {/* The spot pattern is lifted from a photo of a real fawn. */}
            <mask id={`fawn-spots-${key}`} maskUnits="userSpaceOnUse" x={0} y={0} width={art.w} height={art.h}>
              <image href="/fawn-spots.png" x={body.x} y={body.y} width={body.w} height={body.h} preserveAspectRatio="none" />
            </mask>
            <path d={art.d} className={`fawn fawn--${id}`} />
            <rect
              className="fawn-spots"
              width={art.w}
              height={art.h}
              mask={`url(#fawn-spots-${key})`}
              clipPath={`url(#fawn-clip-${key})`}
            />
          </g>
        );
      })}

      <g className="fawn-links">
        {nav.map((item, i) => {
          const stop = trail.stops[i];
          if (!stop) return null;
          const l = layout.label(stop, i);
          const delay = { animationDelay: `${900 + i * 260}ms` };
          return (
            <a key={item.href} href={item.href} className="fawn-link" style={delay}>
              {l.tick && <line x1={stop[0]} x2={stop[0]} y1={l.tick[0]} y2={l.tick[1]} className="fawn-tick" />}
              <text x={l.x} y={l.y} textAnchor={l.anchor}>
                <tspan className="fawn-word">{item.label}</tspan>
              </text>
            </a>
          );
        })}
      </g>

      <text className="fawn-copy" x={layout.copy.x} y={layout.copy.y}>
        © {new Date().getFullYear()} {site.name}
      </text>
    </svg>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  // Light mode shows an open fawn eye; dark mode a sleeping one.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);
  const next = theme === "dark" ? "light" : "dark";
  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <img src="/eye-open.webp" alt="" className={`theme-eye${theme === "dark" ? "" : " is-on"}`} />
      <img src="/eye-closed.webp" alt="" className={`theme-eye${theme === "dark" ? " is-on" : ""}`} />
    </button>
  );
}

export function FawnHome() {
  const [spotted, setSpotted] = useState<Record<string, boolean>>({});
  const onToggle = (id: "left") => setSpotted((s) => ({ ...s, [id]: !s[id] }));
  return (
    <div className="fawn-home">
      <ThemeToggle />
      <h1 className="sr-only">{site.name}</h1>
      <Scene layout={DESKTOP} spotted={spotted} onToggle={onToggle} />
      <Scene layout={MOBILE} spotted={spotted} onToggle={onToggle} />
    </div>
  );
}

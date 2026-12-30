"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";
import {
  FAWN_LEFT,
  FAWN_RIGHT,
  TRAIL_DESKTOP,
  TRAIL_MOBILE,
} from "@/components/fawnArt";

const NUMERALS = ["I", "II", "III", "IV", "V", "VI"];

type Layout = {
  id: string;
  viewBox: string;
  trail: { prints: number[][]; stops: number[][] };
  name: { x: number; y: number; size: number };
  copy: { x: number; y: number };
  left: { x: number; y: number; scale: number };
  right: { x: number; y: number; scale: number };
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
  copy: { x: 72, y: 866 },
  left: { x: 760, y: 282, scale: 1 },
  right: { x: 1080, y: 215, scale: 1 },
  label: ([x, y]) => ({ x: x - 30, y: y - 44, anchor: "start", tick: [y - 34, y - 14] }),
};

const MOBILE: Layout = {
  id: "mob",
  viewBox: "0 0 400 860",
  trail: TRAIL_MOBILE,
  name: { x: 28, y: 165, size: 50 },
  copy: { x: 28, y: 840 },
  left: { x: 196, y: 632, scale: 0.36 },
  right: { x: 290, y: 604, scale: 0.34 },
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
  onToggle: (id: "left" | "right") => void;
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

      <defs>
        <g id={`hoof-${layout.id}`}>
          <path d="M-0.9 -11 C-3.4 -9.4 -6.2 -3.6 -6.3 2.6 C-6.4 7.4 -4.6 9.6 -2.3 9.4 C-1.2 9.3 -1 6 -0.9 2 C-0.8 -3 -0.7 -7 -0.9 -11Z" />
          <path d="M0.9 -11 C3.4 -9.4 6.2 -3.6 6.3 2.6 C6.4 7.4 4.6 9.6 2.3 9.4 C1.2 9.3 1 6 0.9 2 C0.8 -3 0.7 -7 0.9 -11Z" />
        </g>
        {/* Pressed into soft ground: rough edges, a little grit, and a
            shadow along the rim where the light (top left) can't reach. */}
        <filter id={`press-${layout.id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={1.1} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feColorMatrix in="d" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="a" />
          <feOffset in="a" dx={0.8} dy={1.1} result="o" />
          <feGaussianBlur in="o" stdDeviation={1.5} result="ob" />
          <feComposite in="a" in2="ob" operator="out" result="rim" />
          <feFlood className="fawn-rim" result="rc" />
          <feComposite in="rc" in2="rim" operator="in" result="shadow" />
          <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves={1} seed={9} result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0.6 -0.15" result="gg" />
          <feComposite in="gg" in2="a" operator="in" result="grit" />
          <feMerge>
            <feMergeNode in="d" />
            <feMergeNode in="grit" />
            <feMergeNode in="shadow" />
          </feMerge>
        </filter>
      </defs>

      <g className="fawn-prints" aria-hidden="true" filter={`url(#press-${layout.id})`}>
        {trail.prints.map(([x, y, r], i) => (
          <g
            key={i}
            className="fawn-print"
            transform={`translate(${x} ${y}) rotate(${r}) scale(0.95)`}
            style={{ animationDelay: `${300 + i * 70}ms` }}
          >
            <use href={`#hoof-${layout.id}`} />
            {i % 5 === 2 && (
              <>
                <ellipse cx={-3.6} cy={14.5} rx={1.3} ry={1.7} />
                <ellipse cx={3.6} cy={14.5} rx={1.3} ry={1.7} />
              </>
            )}
            <g opacity={0.5}>
              {[0, 1, 2].map((k) => {
                const h = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453;
                const u = h - Math.floor(h);
                const v = (h * 7.31) % 1;
                return <circle key={k} cx={(u - 0.5) * 18} cy={(Math.abs(v) - 0.5) * 25} r={0.4 + u * 0.5} />;
              })}
            </g>
          </g>
        ))}
      </g>

      {[
        { id: "left" as const, art: FAWN_LEFT, at: layout.left, body: { x: 20, y: 150, w: 340, h: 165 } },
        { id: "right" as const, art: FAWN_RIGHT, at: layout.right, body: { x: 70, y: 225, w: 245, h: 150 } },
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
                <tspan className="fawn-num">{NUMERALS[i]}</tspan>
                <tspan className="fawn-word" dx="10">
                  {item.label}
                </tspan>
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
  const onToggle = (id: "left" | "right") => setSpotted((s) => ({ ...s, [id]: !s[id] }));
  return (
    <div className="fawn-home">
      <ThemeToggle />
      <h1 className="sr-only">{site.name}</h1>
      <Scene layout={DESKTOP} spotted={spotted} onToggle={onToggle} />
      <Scene layout={MOBILE} spotted={spotted} onToggle={onToggle} />
    </div>
  );
}

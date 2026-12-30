"use client";

import { useState } from "react";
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
  name: { x: 72, y: 136, size: 76 },
  copy: { x: 72, y: 866 },
  left: { x: 760, y: 282, scale: 1 },
  right: { x: 1080, y: 215, scale: 1 },
  label: ([x, y]) => ({ x: x - 30, y: y - 44, anchor: "start", tick: [y - 34, y - 14] }),
};

const MOBILE: Layout = {
  id: "mob",
  viewBox: "0 0 400 860",
  trail: TRAIL_MOBILE,
  name: { x: 28, y: 120, size: 50 },
  copy: { x: 28, y: 840 },
  left: { x: 196, y: 632, scale: 0.36 },
  right: { x: 290, y: 604, scale: 0.34 },
  label: ([x, y]) =>
    x > 200
      ? { x: x - 20, y: y + 8, anchor: "end" }
      : { x: x + 20, y: y + 8, anchor: "start" },
};

function Scene({ layout, hop, onHop }: { layout: Layout; hop: string | null; onHop: (id: string) => void }) {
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

      <g className="fawn-prints" aria-hidden="true">
        {trail.prints.map(([x, y, r], i) => (
          <g
            key={i}
            className="fawn-print"
            transform={`translate(${x} ${y}) rotate(${r})`}
            style={{ animationDelay: `${300 + i * 70}ms` }}
          >
            <path d="M-1 -7 C-6 -6 -6 4 -2 7 L-1 7 Z" />
            <path d="M1 -7 C6 -6 6 4 2 7 L1 7 Z" />
          </g>
        ))}
      </g>

      {[
        { id: "left", art: FAWN_LEFT, at: layout.left },
        { id: "right", art: FAWN_RIGHT, at: layout.right },
      ].map(({ id, art, at }) => (
        <g key={id} transform={`translate(${at.x} ${at.y}) scale(${at.scale})`}>
          <path
            d={art.d}
            className={`fawn fawn--${id}${hop === id ? " is-hopping" : ""}`}
            onClick={() => onHop(id)}
            onAnimationEnd={() => onHop("")}
          />
        </g>
      ))}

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

export function FawnHome() {
  const [hop, setHop] = useState<string | null>(null);
  const onHop = (id: string) => setHop(id || null);
  return (
    <div className="fawn-home">
      <h1 className="sr-only">{site.name}</h1>
      <Scene layout={DESKTOP} hop={hop} onHop={onHop} />
      <Scene layout={MOBILE} hop={hop} onHop={onHop} />
    </div>
  );
}

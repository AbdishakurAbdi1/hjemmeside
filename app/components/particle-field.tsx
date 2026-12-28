"use client";

import { useSyncExternalStore } from "react";
import { getSeason, type Season } from "../lib/season";
import { seasonShapes } from "./particle-shapes";

const particles: Array<{ left?: string; right?: string; dur: number; delay: number }> = [
  // Left side margin
  { left: "2%",  dur: 14, delay: -3  },
  { left: "6%",  dur: 18, delay: -9  },
  { left: "16%", dur: 16, delay: -11 },
  { left: "8%",  dur: 20, delay: -7  },
  { left: "18%", dur: 11, delay: -5  },
  { left: "13%", dur: 17, delay: -1  },
  { left: "21%", dur: 19, delay: -15 },
  // Right side margin
  { right: "2%",  dur: 16, delay: -6  },
  { right: "11%", dur: 18, delay: -4  },
  { right: "16%", dur: 14, delay: -12 },
  { right: "4%",  dur: 11, delay: -14 },
  { right: "18%", dur: 15, delay: -7  },
  { right: "1%",  dur: 22, delay: -19 },
  { right: "21%", dur: 19, delay: -16 },
  // Centre - visible in the gap above the content box, hidden behind it below
  { left: "35%", dur: 20, delay: -11 },
  { left: "42%", dur: 13, delay: -7  },
  { left: "57%", dur: 15, delay: -14 },
  { left: "64%", dur: 21, delay: -8  },
  { left: "31%", dur: 19, delay: -5  },
  { left: "60%", dur: 14, delay: -10 },
];

// Sesongen leses én gang per sidevisning, så det er ingenting å lytte på
const subscribe = () => () => {};

function getCurrentSeason(): Season {
  // Forhåndsvisning under utvikling, f.eks. /?season=halloween
  if (process.env.NODE_ENV === "development") {
    const preview = new URLSearchParams(window.location.search).get("season");
    if (preview && Object.hasOwn(seasonShapes, preview)) return preview as Season;
  }
  return getSeason(new Date());
}

export default function ParticleField() {
  // Siden bygges statisk, så datoen må leses i nettleseren. På serveren er sesongen ukjent (null).
  const season = useSyncExternalStore(subscribe, getCurrentSeason, () => null);
  if (!season) return null;

  const shapes = seasonShapes[season];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden hidden lg:block motion-reduce:hidden"
    >
      {particles.map(({ left, right, dur, delay }, i) => {
        const Shape = shapes[i % shapes.length];
        return (
          <div
            key={i}
            className="absolute top-0 animate-particle-fall"
            style={{ left, right, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
          >
            <Shape />
          </div>
        );
      })}
    </div>
  );
}

/**
 * A night sky behind a whole section (the globe's). Most stars are still and
 * drawn once, as one picture; a few dozen separate ones twinkle, each on its
 * own slow rhythm, changing opacity and size only (see .star-twinkle in
 * globals.css). The positions come from a fixed seed, so the server and the
 * browser draw the same sky and nothing shifts on load.
 */

/** Small seeded random number generator (mulberry32). */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VIEW_W = 1600;
const VIEW_H = 900;
const r1 = (n: number) => Math.round(n * 10) / 10;
const r2 = (n: number) => Math.round(n * 100) / 100;

const rand = seeded(20261205);

/** Still stars: mostly faint and small, a few brighter ones. */
const still = Array.from({ length: 190 }, () => {
  const depth = rand();
  return {
    x: r1(rand() * VIEW_W),
    y: r1(rand() * VIEW_H),
    r: r2(0.45 + depth * depth * 1.1),
    o: r2(0.22 + depth * 0.6),
  };
});

/** Twinkling stars, kept away from the top and bottom edges where the sky fades out. */
const twinkling = Array.from({ length: 30 }, () => ({
  x: r1(2 + rand() * 96),
  y: r1(14 + rand() * 72),
  size: rand() < 0.3 ? 3 : 2,
  duration: r1(2.8 + rand() * 4.2),
  delay: r1(-rand() * 7),
}));

export default function StarField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg
        className="star-sky absolute inset-0 h-full w-full"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        fill="#fff"
      >
        {still.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
        ))}
      </svg>
      {twinkling.map((s, i) => (
        <span
          key={i}
          className="star-twinkle absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

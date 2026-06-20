const WORDS = [
  "Force",
  "Cardio",
  "Fonctionnel",
  "Discipline",
  "Mobilité",
  "Conditionnement",
  "Suivi 1:1",
  "Technique",
  "Endurance",
];

/**
 * Bande de vocabulaire de marque. Défile lentement (animation CSS),
 * et reste lisible/statique en prefers-reduced-motion.
 */
export function MarqueeBand() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="border-y border-line bg-ink-800 py-4">
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
          {row.map((w, i) => (
            <li
              key={`${w}-${i}`}
              className="flex items-center gap-8 font-display text-lg font-medium uppercase tracking-[0.18em] text-muted"
            >
              {w}
              <span aria-hidden className="size-1.5 rounded-full bg-orange" />
            </li>
          ))}
        </ul>
        <ul
          aria-hidden
          className="flex shrink-0 animate-marquee items-center gap-8 pr-8"
        >
          {row.map((w, i) => (
            <li
              key={`dup-${w}-${i}`}
              className="flex items-center gap-8 font-display text-lg font-medium uppercase tracking-[0.18em] text-muted"
            >
              {w}
              <span aria-hidden className="size-1.5 rounded-full bg-orange" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";

/**
 * Monogramme Fit Space — version plate/vectorisée du logo 3D.
 * Haltère (plaques) + ligne cardio en guise de barre = identité de la marque.
 * Utilise currentColor pour s'adapter au contexte (orange / bone).
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="Logo Fit Space"
      fill="none"
      stroke="currentColor"
      strokeWidth={4.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 24v16" />
      <path d="M19 19v26" />
      <path d="M52 24v16" />
      <path d="M45 19v26" />
      <path d="M19 32h6l3.5-10 4 20 3.5-10h6" />
    </svg>
  );
}

/**
 * Logo complet : monogramme + lettrage capitales façon enseigne.
 * `compact` masque la baseline « Personal Training ».
 */
export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark className="h-8 w-8 shrink-0 text-orange" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold uppercase tracking-tight text-bone">
          Fit<span className="text-orange"> Space</span>
        </span>
        {!compact && (
          <span className="font-display text-[0.6rem] font-medium uppercase tracking-[0.34em] text-muted">
            Personal Training
          </span>
        )}
      </span>
    </span>
  );
}

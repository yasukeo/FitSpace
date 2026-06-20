"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * ÉLÉMENT SIGNATURE — la ligne cardio du logo Fit Space.
 * Tracé ECG répété horizontalement, avec un point lumineux qui « bat ».
 * Tiré directement de la marque (la barre de l'haltère = un battement cardio).
 *
 * - `animated` : le tracé se dessine + un point parcourt la ligne.
 * - prefers-reduced-motion : tracé statique, aucun mouvement.
 */
const PULSE =
  "M0 16 H40 l6 0 l4 -11 l5 22 l4 -11 l6 0 H110 l6 0 l4 -11 l5 22 l4 -11 l6 0 H220";

export function CardioLine({
  className,
  animated = true,
  strokeWidth = 2,
}: {
  className?: string;
  animated?: boolean;
  strokeWidth?: number;
}) {
  const reduce = useReducedMotion();
  const doAnimate = animated && !reduce;

  return (
    <svg
      viewBox="0 0 220 32"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-full text-orange", className)}
    >
      {/* trace fantôme pour donner de la profondeur */}
      <path
        d={PULSE}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.18}
      />
      <motion.path
        d={PULSE}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={doAnimate ? { pathLength: 0, opacity: 0.4 } : false}
        whileInView={doAnimate ? { pathLength: 1, opacity: 1 } : undefined}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
    </svg>
  );
}

/**
 * Variante « battement » autonome pour le hero : un point qui parcourt
 * la ligne en boucle, façon moniteur cardiaque en séance.
 */
export function CardioPulse({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("relative w-full", className)}>
      <svg
        viewBox="0 0 220 32"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="h-10 w-full text-orange"
      >
        <path
          d={PULSE}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.22}
        />
        <motion.path
          d={PULSE}
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          initial={reduce ? { strokeDasharray: "1 0" } : { strokeDasharray: "0.14 0.86", strokeDashoffset: 0 }}
          animate={
            reduce
              ? undefined
              : { strokeDashoffset: [0, -1] }
          }
          transition={{ duration: 3.2, ease: "linear", repeat: Infinity }}
          style={{ filter: "drop-shadow(0 0 6px rgba(255,144,0,0.65))" }}
        />
      </svg>
    </div>
  );
}

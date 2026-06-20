"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, MessageCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardioPulse } from "@/components/cardio-line";
import { useParallax } from "@/components/use-parallax";
import { whatsappUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const PROOFS = [
  "Coaching individuel 1:1",
  "Programme sur-mesure",
  "Force · Cardio · Fonctionnel",
];

export function Hero() {
  const reduce = useReducedMotion();
  const imageRef = useParallax<HTMLDivElement>(70);

  return (
    <section
      id="top"
      className="noise relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* halo orange ambiant (intensité, sans gradient cliché) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] -z-0 h-[42rem] w-[42rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,144,0,0.16), transparent 70%)",
        }}
      />

      <div className="container-fs relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* ---- Colonne texte ---- */}
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
        >
          <motion.p variants={reduce ? undefined : item} className="eyebrow">
            Personal training · Témara
          </motion.p>

          <motion.h1
            variants={reduce ? undefined : item}
            className="mt-4 text-[2.2rem] leading-[0.97] text-bone sm:text-5xl lg:text-7xl"
          >
            L&apos;entraînement qui vous prend{" "}
            <span className="text-orange">au sérieux.</span>
          </motion.h1>

          <motion.p
            variants={reduce ? undefined : item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Coaching fonctionnel à Guich El Oudaya. Un coach, un programme à
            vous, une intensité qui produit des résultats — pas une salle
            anonyme où l&apos;on se perd dans la masse.
          </motion.p>

          <motion.ul
            variants={reduce ? undefined : item}
            className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5"
          >
            {PROOFS.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2 text-sm font-medium text-bone/90"
              >
                <Check className="size-4 text-orange" />
                {p}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={reduce ? undefined : item}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg">
              <a href="#contact">
                Réserver une séance <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle /> Essai sur WhatsApp
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* ---- Colonne visuelle : vraie photo + moniteur de séance ---- */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.98 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-line bg-surface-700">
            <div ref={imageRef} className="absolute inset-0 scale-110">
              <Image
                src="/photos/coach-assault-bike.jpg"
                alt="Coach Fit Space en plein effort sur l'assault bike, dans la salle de Témara"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            {/* lisibilité : voile navy bas */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent"
            />
            {/* liseré orange signature */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1 bg-orange/80"
            />
          </div>

          <SessionMonitor />
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Moniteur de séance — élément signature : chrono qui défile + ligne cardio.
 * Décoratif (façon minuteur d'entraînement), pas une donnée factuelle.
 */
function SessionMonitor() {
  const reduce = useReducedMotion();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setSeconds((s) => (s + 1) % (45 * 60)), 1000);
    return () => clearInterval(id);
  }, [reduce]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="absolute -bottom-6 left-4 right-4 rounded-xl border border-line bg-ink/80 p-4 backdrop-blur-md sm:left-6 sm:right-auto sm:w-72">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-glow rounded-full bg-orange" />
          </span>
          En séance
        </span>
        <span className="font-display text-2xl tabular-nums tracking-tight text-bone">
          {mm}:{ss}
        </span>
      </div>
      <CardioPulse className="mt-2" />
      <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted/80">
        Minuteur de séance
      </p>
    </div>
  );
}

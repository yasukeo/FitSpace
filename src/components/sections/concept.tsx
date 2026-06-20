"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UserRound, Dumbbell, Gauge, LineChart } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const PILLARS = [
  {
    icon: UserRound,
    title: "Coaching individuel",
    body: "Vous n'êtes jamais un numéro. Chaque séance est encadrée, corrigée et ajustée en direct par votre coach.",
  },
  {
    icon: Dumbbell,
    title: "Entraînement fonctionnel",
    body: "Des mouvements utiles : force, cardio, gainage, mobilité. Le vrai matériel de la salle, utilisé intelligemment.",
  },
  {
    icon: Gauge,
    title: "Intensité maîtrisée",
    body: "On pousse fort, mais jamais n'importe comment. La technique passe avant la charge, à chaque répétition.",
  },
  {
    icon: LineChart,
    title: "Suivi réel",
    body: "Votre coach connaît votre niveau, vos objectifs et votre progression. On avance avec un cap, pas au hasard.",
  },
];

const STATS = [
  { value: 1, suffix: ":1", label: "Coaching individuel" },
  { value: 100, suffix: "%", label: "Programme sur-mesure" },
  { value: 3, suffix: "", label: "Piliers : force · cardio · fonctionnel" },
];

export function Concept() {
  return (
    <section
      id="concept"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* texture pulse générée (Higgsfield) — discrète */}
      <Image
        src="/textures/pulse-pattern.png"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        quality={60}
        className="pointer-events-none absolute inset-0 -z-0 object-cover opacity-[0.05] [mask-image:radial-gradient(120%_80%_at_50%_0%,#000,transparent_75%)]"
      />
      <div className="container-fs relative z-10">
        <SectionHeading
          eyebrow="Le concept Fit Space"
          title={
            <>
              Pas une salle.
              <br />
              <span className="text-orange">Un coaching.</span>
            </>
          }
          intro="Fit Space est une salle boutique de personal training. Ici, on ne vend pas un badge d'accès : on vous accompagne, séance après séance, vers un objectif clair."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <article className="card noise group relative h-full overflow-hidden p-6 transition-colors hover:border-orange/40">
                <span className="inline-flex size-11 items-center justify-center rounded-lg bg-orange/10 text-orange ring-1 ring-orange/20 transition-colors group-hover:bg-orange/15">
                  <p.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-xl text-bone">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <StatBand />
      </div>
    </section>
  );
}

/** Bande de chiffres honnêtes (pas de métrique inventée), count-up via GSAP. */
function StatBand() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
          onUpdate: () => {
            node.firstChild!.textContent = String(Math.round(obj.v));
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3"
    >
      {STATS.map((s) => (
        <div key={s.label} className="bg-ink-800 p-7 text-center sm:text-left">
          <p className="font-display text-5xl font-bold tracking-tight text-orange sm:text-6xl">
            <span data-count={s.value} className="tabular-nums">
              {s.value}
            </span>
            {s.suffix}
          </p>
          <p className="mt-2 text-sm text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

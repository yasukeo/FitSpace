"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { useParallax } from "@/components/use-parallax";
import { site } from "@/lib/site";

export function Coach() {
  const imgRef = useParallax<HTMLDivElement>(60);

  return (
    <section
      id="coach"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* champ d'énergie chaud généré (Higgsfield) — rappel du mur intérieur kaki */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 -z-0 h-1/2 w-2/3 overflow-hidden [mask-image:radial-gradient(70%_70%_at_70%_50%,#000,transparent)]"
      >
        <Image
          src="/textures/energy-streaks.png"
          alt=""
          fill
          sizes="66vw"
          quality={55}
          className="object-cover opacity-[0.09]"
        />
      </div>
      <div className="container-fs relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* photo réelle du coach */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-line bg-surface-700">
            <div ref={imgRef} className="absolute inset-0 scale-110">
              <Image
                src="/photos/coach-nutrition.jpg"
                alt={`${site.coach.name} au bar nutrition de Fit Space`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
            />
          </div>
        </Reveal>

        {/* bio */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">Le coach</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-3 text-4xl text-bone sm:text-5xl">
              {site.coach.name}
            </h2>
            <p className="mt-2 font-display text-sm uppercase tracking-[0.2em] text-orange">
              {site.coach.role}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Derrière Fit Space, il y a un coach présent à chaque séance. Pas
                un planning anonyme : quelqu&apos;un qui connaît votre prénom,
                votre niveau et ce qui vous freine.
              </p>
              <p>
                Spécialisé en entraînement fonctionnel, il construit des
                programmes sur-mesure — force, cardio, mobilité — et reste à
                côté de vous pour corriger, doser et faire progresser.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <figure className="mt-8 rounded-xl border border-line bg-ink-800 p-6">
              <Quote className="size-6 text-orange" />
              <blockquote className="mt-3 font-display text-xl leading-snug text-bone">
                « On ne vous inscrit pas. On vous transforme. »
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted">
                — {site.coach.name}, {site.coach.role}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

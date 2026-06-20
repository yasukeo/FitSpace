"use client";

import Image from "next/image";
import { useState } from "react";
import { MessageCircle, Clock, MapPin, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { site, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const GOALS = [
  "Perte de poids",
  "Prise de masse / force",
  "Remise en forme",
  "Préparation physique",
];

const STEPS = [
  "Vous nous écrivez sur WhatsApp, avec votre objectif.",
  "On vous répond et on fixe un créneau qui vous arrange.",
  "Vous venez pour votre première séance.",
];

export function Contact() {
  const [goal, setGoal] = useState<string | null>(null);

  const message = goal
    ? `Bonjour Fit Space, je souhaite réserver une séance d'essai (objectif : ${goal}).`
    : "Bonjour Fit Space, je souhaite réserver une séance d'essai.";

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* ligne cardio générée (Higgsfield) — battement au moment de la conversion */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[460px] overflow-hidden [mask-image:linear-gradient(180deg,#000_35%,transparent)]"
      >
        <Image
          src="/textures/cardio-ecg.png"
          alt=""
          fill
          sizes="100vw"
          quality={65}
          className="object-cover opacity-55"
        />
      </div>

      <div className="container-fs relative z-10">
        <SectionHeading
          eyebrow="Réservation"
          title={
            <>
              Réservez votre <span className="text-orange">première séance</span>
            </>
          }
          intro="Tout se passe sur WhatsApp : un message et on vous répond vite pour caler votre créneau. Pas de formulaire, pas d'attente."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Carte WhatsApp principale */}
          <Reveal className="card relative flex flex-col p-7 sm:p-9">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#7ef0a3]">
              <MessageCircle className="size-4" /> Réservation par WhatsApp
            </span>

            <h3 className="mt-6 text-2xl text-bone">
              Quel est votre objectif&nbsp;?
            </h3>
            <p className="mt-2 text-sm text-muted">
              Choisissez (optionnel) — on adapte le message, vous n&apos;avez
              plus qu&apos;à l&apos;envoyer.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {GOALS.map((g) => {
                const active = goal === g;
                return (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGoal(active ? null : g)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "border-orange bg-orange text-ink"
                        : "border-line text-bone/80 hover:border-orange/60 hover:text-bone",
                    )}
                  >
                    {g}
                  </button>
                );
              })}
            </div>

            <Button asChild variant="whatsapp" size="lg" className="mt-7 w-full">
              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle /> Réserver sur WhatsApp · {site.phoneDisplay}
              </a>
            </Button>

            <ul className="mt-6 grid gap-2.5 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Check className="size-4 shrink-0 text-orange" /> Réponse rapide,
                directement avec le coach.
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 shrink-0 text-orange" /> On parle de
                votre niveau avant de commencer.
              </li>
            </ul>
          </Reveal>

          {/* Aside : comment ça se passe + infos */}
          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="card flex flex-col p-6">
              <h3 className="text-lg text-bone">Comment ça se passe</h3>
              <ol className="mt-5 space-y-5">
                {STEPS.map((step, i) => (
                  <li key={i} className="flex gap-3.5">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-orange/10 font-display text-sm font-semibold text-orange ring-1 ring-orange/20">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-muted">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card flex flex-col gap-4 p-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-orange" />
                <span className="text-muted">
                  {site.address.street}, {site.address.locality}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-orange" />
                <span className="text-muted">
                  Lun–Ven 07:00–22:00 · Sam 09:00–20:00 · Dim fermé
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

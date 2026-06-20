import { Dumbbell, HeartPulse, Waypoints } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { CardioLine } from "@/components/cardio-line";

const METHODS = [
  {
    icon: Dumbbell,
    tag: "01",
    title: "Force",
    body: "Poids libres et charges adaptées à votre niveau. On construit de la force réelle, avec une technique propre — la charge ne monte que quand le mouvement est maîtrisé.",
    tools: ["Poids libres", "Charges adaptées", "Gainage"],
  },
  {
    icon: HeartPulse,
    tag: "02",
    title: "Cardio",
    body: "Assault bike, intervalles et conditionnement. On travaille le souffle et la résistance pour que l'effort se voie dans la durée, pas seulement le jour J.",
    tools: ["Assault bike", "Intervalles", "Conditionnement"],
  },
  {
    icon: Waypoints,
    tag: "03",
    title: "Fonctionnel",
    body: "Élastiques, sangles de suspension, corde à sauter, mobilité. Des mouvements complets qui renforcent le corps pour la vie de tous les jours, pas juste pour la photo.",
    tools: ["Suspension", "Élastiques", "Corde à sauter"],
  },
];

export function Method() {
  return (
    <section
      id="methode"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface-700/40 py-20 sm:py-28"
    >
      {/* rappel kaki du mur intérieur, très discret */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-[0.07]"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 0%, #a38e61 0%, transparent 60%)",
        }}
      />
      <div className="container-fs relative z-10">
        <SectionHeading
          eyebrow="Méthode d'entraînement"
          title={
            <>
              Ce qu&apos;on entraîne,
              <br />
              <span className="text-orange">vraiment.</span>
            </>
          }
          intro="On ne vend pas dix cours à la mode. On entraîne ce qui fonctionne — exactement ce que vous voyez dans la salle."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {METHODS.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08} className="h-full">
              <article className="card group relative flex h-full flex-col p-7 transition-colors hover:border-orange/40">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-orange/10 text-orange ring-1 ring-orange/20">
                    <m.icon className="size-6" />
                  </span>
                  <span className="font-display text-5xl font-bold text-bone/10">
                    {m.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl text-bone">{m.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {m.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {m.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line px-3 py-1 text-xs font-medium text-bone/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <CardioLine className="mt-14 h-5 opacity-40" />
      </div>
    </section>
  );
}

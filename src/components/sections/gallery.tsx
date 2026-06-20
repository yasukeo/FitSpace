import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const PHOTOS = [
  {
    src: "/photos/devanture-fit-space.jpg",
    alt: "Devanture de Fit Space avec l'enseigne Personal Training, Guich El Oudaya à Témara",
    title: "Le local",
    caption: "Façade — Guich El Oudaya, Témara",
    // l'enseigne est en haut de l'image : on garde le cadrage haut intact
    position: "object-top",
  },
  {
    src: "/photos/coach-assault-bike.jpg",
    alt: "Séance de cardio sur assault bike dans la salle Fit Space",
    title: "Conditionnement",
    caption: "Assault bike & cardio",
    position: "object-center",
  },
  {
    src: "/photos/coach-nutrition.jpg",
    alt: "Bar nutrition et compléments chez Fit Space",
    title: "Accompagnement",
    caption: "Conseil & nutrition",
    position: "object-center",
  },
];

export function Gallery() {
  return (
    <section
      id="galerie"
      className="scroll-mt-24 border-t border-line py-20 sm:py-28"
    >
      <div className="container-fs">
        <SectionHeading
          eyebrow="Galerie"
          title="La vraie salle, les vraies séances"
          intro="Pas de photos de catalogue. Voici le lieu, le matériel et l'ambiance tels qu'ils sont à Témara."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08} className="h-full">
              <figure className="group relative aspect-4/5 overflow-hidden rounded-2xl border border-line bg-surface-700">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${p.position}`}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg uppercase tracking-wide text-bone">
                    {p.title}
                  </p>
                  <p className="text-sm text-muted">{p.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

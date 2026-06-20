import { MapPin, Clock, ExternalLink, Navigation } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Location() {
  return (
    <section
      id="localisation"
      className="scroll-mt-24 border-t border-line bg-surface-700/40 py-20 sm:py-28"
    >
      <div className="container-fs">
        <SectionHeading
          eyebrow="Localisation"
          title="Venez nous voir à Témara"
          intro="Fit Space est à Guich El Oudaya. Passez la porte, on vous fait visiter."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* infos */}
          <Reveal className="flex flex-col gap-5">
            <div className="card p-6">
              <h3 className="flex items-center gap-2.5 text-lg text-bone">
                <MapPin className="size-5 text-orange" /> Adresse
              </h3>
              <p className="mt-3 text-muted">
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.country}
              </p>
              <Button asChild variant="outline" size="sm" className="mt-5">
                <a
                  href={site.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation /> Itinéraire
                </a>
              </Button>
            </div>

            <div className="card p-6">
              <h3 className="flex items-center gap-2.5 text-lg text-bone">
                <Clock className="size-5 text-orange" /> Horaires
              </h3>
              <ul className="mt-4 divide-y divide-line text-sm">
                {site.hours.map((h) => {
                  const closed = !h.open;
                  return (
                    <li
                      key={h.day}
                      className="flex items-center justify-between py-2"
                    >
                      <span className="text-bone/90">{h.day}</span>
                      <span
                        className={
                          closed
                            ? "text-muted"
                            : "font-medium tabular-nums text-bone"
                        }
                      >
                        {closed ? "Fermé" : `${h.open} – ${h.close}`}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* carte */}
          <Reveal delay={0.1}>
            <div className="relative h-full min-h-80 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Carte Google Maps — Fit Space, Témara"
                src={site.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[0.3] contrast-[1.05]"
              />
              <a
                href={site.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-ink/85 px-3 py-2 text-xs font-medium text-bone backdrop-blur transition-colors hover:text-orange"
              >
                Ouvrir dans Google Maps <ExternalLink className="size-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

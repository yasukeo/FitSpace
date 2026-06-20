import { MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/social-icons";
import { Logo } from "@/components/brand-mark";
import { CardioLine } from "@/components/cardio-line";
import { site, whatsappUrl } from "@/lib/site";

const NAV = [
  { href: "#concept", label: "Concept" },
  { href: "#methode", label: "Méthode" },
  { href: "#coach", label: "Coach" },
  { href: "#galerie", label: "Galerie" },
  { href: "#localisation", label: "Localisation" },
  { href: "#contact", label: "Réserver" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-ink-800">
      <div className="container-fs pt-16 pb-10">
        <CardioLine className="mb-12 h-6 opacity-50" />

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Personal training et coaching fonctionnel à {site.city}. Un coach
              impliqué, un programme à vous, des résultats qui tiennent.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {site.social.instagram && (
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Fit Space"
                  className="rounded-md border border-line p-2.5 text-muted transition-colors hover:border-orange hover:text-orange"
                >
                  <InstagramIcon className="size-4" />
                </a>
              )}
              {site.social.facebook && (
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de Fit Space"
                  className="rounded-md border border-line p-2.5 text-muted transition-colors hover:border-orange hover:text-orange"
                >
                  <FacebookIcon className="size-4" />
                </a>
              )}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Fit Space"
                className="rounded-md border border-line p-2.5 text-muted transition-colors hover:border-orange hover:text-orange"
              >
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Plan du site">
            <h2 className="font-display text-sm uppercase tracking-[0.2em] text-bone">
              Le site
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-orange"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm uppercase tracking-[0.2em] text-bone">
              Nous trouver
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-orange" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.locality}, {site.address.country}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-orange" />
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-orange"
                >
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Tous droits réservés.
          </p>
          <p>
            Coaching fonctionnel · Personal training · {site.address.locality}
          </p>
        </div>
      </div>
    </footer>
  );
}

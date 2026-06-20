"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { site, whatsappUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#concept", label: "Concept" },
  { href: "#methode", label: "Méthode" },
  { href: "#coach", label: "Coach" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="container-fs flex h-18 items-center justify-between py-3">
        <a href="#top" aria-label="Fit Space — accueil" className="rounded-sm">
          <Logo />
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 font-display text-sm font-medium uppercase tracking-wide text-muted transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter Fit Space sur WhatsApp"
            className="rounded-md p-2.5 text-muted transition-colors hover:text-orange"
          >
            <MessageCircle className="size-5" />
          </a>
          <Button asChild size="sm">
            <a href="#contact">Réserver une séance</a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-md p-2 text-bone transition-colors hover:text-orange lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line bg-ink/95 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-fs py-6">
              <ul className="flex flex-col gap-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-2 py-3 font-display text-2xl font-medium uppercase tracking-wide text-bone transition-colors hover:text-orange"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    Réserver une séance
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="lg">
                  <a
                    href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle /> WhatsApp · {site.phoneDisplay}
                  </a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import type { Metadata, Viewport } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site, SCHEMA_DAYS } from "@/lib/site";

// Display athlétique condensée (écho aux capitales de l'enseigne)
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

// Body très lisible
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Fit Space — personal training et coaching fonctionnel à Guich El Oudaya, Témara. Coaching individuel 1:1, force, cardio et entraînement fonctionnel. Réservez votre séance d'essai.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fit Space — Personal Training & coaching fonctionnel à Témara",
    template: "%s · Fit Space",
  },
  description,
  keywords: [
    "personal training Témara",
    "coach sportif Témara",
    "coaching fonctionnel",
    "salle de sport Guich El Oudaya",
    "musculation Témara",
    "préparation physique",
    "Fit Space",
  ],
  authors: [{ name: "Fit Space" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: site.url,
    siteName: site.name,
    title: "Fit Space — Personal Training à Témara",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Fit Space — Personal Training à Témara",
    description,
  },
  robots: { index: true, follow: true },
  category: "fitness",
};

export const viewport: Viewport = {
  themeColor: "#080E1A",
  colorScheme: "dark",
};

function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["HealthClub", "SportsActivityLocation"],
    name: site.legalName,
    description,
    url: site.url,
    image: `${site.url}/photos/devanture-fit-space.jpg`,
    telephone: site.phoneDisplay,
    priceRange: "$$",
    currenciesAccepted: "MAD",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.mapsPlaceUrl,
    areaServed: ["Témara", "Rabat", "Harhoura", "Aïn Atiq"],
    sameAs: Object.values(site.social).filter(Boolean),
    openingHoursSpecification: site.hours
      .filter((h) => h.open)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${SCHEMA_DAYS[h.day]}`,
        opens: h.open,
        closes: h.close,
      })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${oswald.variable} ${inter.variable}`}>
      <body className="min-h-svh">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-orange focus:px-4 focus:py-2 focus:font-display focus:uppercase focus:text-ink"
        >
          Aller au contenu
        </a>
        <SmoothScroll>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </SmoothScroll>
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}

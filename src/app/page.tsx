import { Hero } from "@/components/sections/hero";
import { MarqueeBand } from "@/components/sections/marquee-band";
import { Concept } from "@/components/sections/concept";
import { Method } from "@/components/sections/method";
import { Coach } from "@/components/sections/coach";
import { Gallery } from "@/components/sections/gallery";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <Concept />
      <Method />
      <Coach />
      <Gallery />
      <Location />
      <Contact />
    </>
  );
}

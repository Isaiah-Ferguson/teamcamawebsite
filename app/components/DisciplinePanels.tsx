import Image from "next/image";
import Link from "next/link";
import { programPath, programs, type Program } from "../lib/programs";

/**
 * Photos for the Classes opening, one per program. They are not the ones shown
 * further down that page. `framing` picks what stays in the slanted crop; the
 * Jiu-Jitsu photo is enlarged on wide screens so its crest clears the title.
 */
const photos: Record<Program["id"], { src: string; framing: string; sizes: string }> = {
  bjj: { src: "/images/gallery/2024-competition-allie-winston.jpg", framing: "object-[50%_12%] md:object-top md:origin-top md:scale-125 lg:scale-150", sizes: "(max-width: 767px) 45vw, 35vw" },
  "muay-thai": { src: "/images/gallery/training-christian-muay-thai-kick.jpg", framing: "object-[38%_14%] md:object-[38%_20%]", sizes: "(max-width: 767px) 45vw, 28vw" },
  taekwondo: { src: "/images/gallery/2026-team-tkd-thornton-road.jpg", framing: "object-[53%_35%] md:object-[53%_30%]", sizes: "(max-width: 767px) 60vw, 52vw" },
};

/**
 * Three slanted photos that link to the programs. On a wide screen they stand
 * down the right of the opening; below that they are a strip between the title
 * and the text. The slant is in globals.css (.discipline-panels).
 */
export default function DisciplinePanels() {
  return <nav aria-label="Programs" className="discipline-panels">
    {programs.map(program => {
      const photo = photos[program.id];
      // A long name wraps between words, never inside "Jiu-Jitsu" or before the arrow.
      const words = program.name.split(" ");
      const last = words.pop();
      return <Link key={program.id} href={programPath(program)}>
        <Image src={photo.src} alt="" fill sizes={photo.sizes} loading="eager" className={`object-cover ${photo.framing}`} />
        <span className="discipline-name">{words.map(word => `${word} `)}<span className="whitespace-nowrap">{last}<span aria-hidden="true"> ↗</span></span></span>
      </Link>;
    })}
  </nav>;
}

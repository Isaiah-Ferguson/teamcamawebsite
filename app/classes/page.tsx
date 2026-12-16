import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import DisciplinePanels from "../components/DisciplinePanels";
import TrialButton from "../components/TrialButton";
import ClassSchedule from "../components/ClassSchedule";
import FirstVisit from "../components/FirstVisit";
import { programPath, programs } from "../lib/programs";

export const metadata: Metadata = {
  title: "Classes & Schedule",
  description: "Explore Brazilian Jiu-Jitsu, Muay Thai, and Taekwondo classes at Team Cama in Stockton. Find your program, see the weekly schedule, and try a free first class.",
  alternates: { canonical: "/classes" },
};

export default function Classes() {
  return <>
    <Navigation />
    <main id="main" tabIndex={-1}>
      <section className="page-intro discipline-intro relative isolate overflow-hidden">
        <div className="site-container">
          <p className="eyebrow text-primary mb-5">The work starts here</p>
          <h1 className="page-heading mb-6">Find your discipline.</h1>
          <DisciplinePanels />
          <div className="mt-auto flex flex-col items-start gap-6 lg:gap-4 xl:gap-7">
            <p className="text-ink-muted text-base sm:text-lg leading-relaxed text-pretty max-w-xl md:max-w-[min(36rem,44vw)]">Strong fundamentals. Purposeful training. Three ways to challenge yourself—and one team in your corner.</p>
            <div className="flex flex-wrap gap-3 w-full sm:w-auto"><TrialButton className="btn btn-primary grow px-3.5 sm:px-[1.4rem]" /><Link href="#schedule" className="btn btn-secondary grow px-3.5 sm:px-[1.4rem]">Weekly schedule <span aria-hidden="true">↓</span></Link></div>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="site-container space-y-16 md:space-y-24">
          {programs.map((program, i) => <article id={program.id} key={program.id} className="grid md:grid-cols-2 gap-7 md:gap-12 lg:gap-20 items-center">
            <figure className={`relative aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-surface ${i % 2 === 1 ? "md:order-2" : ""}`}>
              <Link href={programPath(program)} aria-label={`${program.name} program details`} className="block absolute inset-0">
                <Image src={program.image} alt={program.alt} fill sizes="(max-width: 768px) 100vw, 50vw" loading={i === 0 ? "eager" : "lazy"} className="object-cover" />
              </Link>
              <figcaption className="absolute bottom-4 left-4 text-xs bg-background/90 text-ink px-3 py-2 pointer-events-none">{program.caption} / Team Cama</figcaption>
            </figure>
            <div>
              <p className="eyebrow text-primary mb-3">0{i + 1} / {program.focus}</p>
              <h2 className="section-heading mb-5"><Link href={programPath(program)} className="hover:text-primary transition-colors">{program.name}</Link></h2>
              <p className="text-ink-muted text-base leading-relaxed mb-6">{program.description}</p>
              <div className="border-y border-rule py-4 mb-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <span>{program.days}</span><span className="text-ink-muted">{program.audience}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-x-7 gap-y-3">
                <TrialButton program={program.name}>Try {program.shortName}</TrialButton>
                <Link href={programPath(program)} className="text-link">{program.shortName} in Stockton <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </article>)}
        </div>
      </section>
      <section id="schedule" className="section-space border-y border-rule bg-surface">
        <div className="site-container">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-9"><div><p className="eyebrow text-primary mb-4">Make time for yourself</p><h2 className="section-heading">On the mat this week.</h2></div><p className="text-ink-muted text-sm">All times Pacific · Stockton, CA</p></div>
          <ClassSchedule />
          <p className="mt-7 pt-5 border-t border-rule text-sm text-ink-muted">Planning your first visit? <Link href="/contact#inquiry" className="underline underline-offset-4 text-ink">Get in touch</Link> so we can help you find the right session.</p>
        </div>
      </section>
      <FirstVisit />
    </main>
    <Footer />
  </>;
}

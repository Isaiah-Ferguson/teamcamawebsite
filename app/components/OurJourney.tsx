import { journey } from "../lib/journey";
import JourneyFilm from "./JourneyFilm";

/** The academy's history: one short film through all four schools, with the story of each year under it. */
export default function OurJourney() {
  return (
    <section id="journey" className="section-space bg-background">
      <div className="site-container">
        <div className="mb-9 max-w-2xl">
          <h2 className="section-heading mb-4">Our journey</h2>
          <p className="text-ink-muted text-base leading-relaxed">Four addresses. The same spirit. Step back inside each one.</p>
        </div>
        <JourneyFilm />
        <ol className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {journey.map((era) => (
            <li key={era.year} className="border-t border-rule pt-5">
              <h3 className="font-headline text-3xl font-semibold uppercase">{era.year}</h3>
              <p className="mt-1 mb-3 text-sm text-primary">{era.label}</p>
              <p className="text-sm leading-relaxed text-ink-muted">{era.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

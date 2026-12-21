"use client";

import { useState } from "react";

import { journey } from "../lib/journey";

/*
 * Click a year to reveal that school: a small 3D model from above (roof off, turning slowly, drag to turn),
 * its story, and a short walk-through video that plays in the model's place.
 * A model is several megabytes, so it loads the first time its year is opened (the first one when the section
 * comes near the screen) and then stays loaded, so going back is instant.
 */

export default function OurJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [opened, setOpened] = useState<number[]>([0]);
  const [walking, setWalking] = useState(false);
  const active = journey[activeIndex];
  const open = (i: number) => {
    setActiveIndex(i);
    setWalking(false);
    setOpened((seen) => (seen.includes(i) ? seen : [...seen, i]));
  };

  return (
    <section className="section-space bg-background">
      <div className="site-container">
        <div className="mb-9 max-w-2xl">
          <h2 className="section-heading mb-4">Our journey</h2>
          <p className="text-ink-muted text-base leading-relaxed">Four addresses. The same spirit. Pick a year to step back inside.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch">
          <div
            className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1 lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-rule pb-2 lg:pb-0 lg:pr-4"
            role="group"
            aria-label="Locations through the years"
          >
            {journey.map((era, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={era.year}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="journey-panel"
                  onClick={() => open(i)}
                  className={`text-left px-4 py-4 transition-colors duration-200 shrink-0 rounded ${
                    isActive ? "bg-surface-2 text-ink" : "text-ink-muted hover:bg-surface-2/60 hover:text-ink"
                  }`}
                >
                  <span className="block font-headline font-bold text-xl">{era.year}</span>
                  <span className="block text-xs text-ink-muted mt-1">{era.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id="journey-panel"
            role="region"
            aria-label={`Academy location: ${active.label}`}
            className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          >
            <figure>
              <div className="relative aspect-[4/3] w-full bg-[#131412] overflow-hidden">
                {opened.map((i) => (
                  <iframe
                    key={journey[i].year}
                    src={journey[i].model}
                    title={`${journey[i].label}: 3D model from above, roof off`}
                    loading="lazy"
                    hidden={i !== activeIndex}
                    className="absolute inset-0 h-full w-full border-0"
                  />
                ))}
                {walking && (
                  <video
                    key={active.walk.video}
                    src={active.walk.video}
                    poster={active.walk.poster}
                    autoPlay
                    muted
                    playsInline
                    controls
                    aria-label={`Walk-through of ${active.label}, rebuilt in 3D`}
                    className="absolute inset-0 h-full w-full bg-[#131412] object-contain"
                  />
                )}
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{walking ? `A walk through ${active.label}, rebuilt in 3D.` : "Drag to turn the model. Use + and −, or click it and scroll, to zoom."}</figcaption>
            </figure>
            <div className="flex flex-col gap-5">
              <p className="text-accent text-sm font-semibold">{active.label}</p>
              <h3 className="font-headline font-semibold text-4xl md:text-5xl text-ink uppercase leading-tight">{active.year}</h3>
              <p className="text-ink-muted text-base leading-relaxed max-w-prose">{active.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                <button type="button" onClick={() => setWalking((on) => !on)} aria-controls="journey-panel" className="btn btn-primary">
                  {walking ? "Back to the model" : <>Walk through it <span aria-hidden="true">▶</span></>}
                </button>
                <button
                  type="button"
                  onClick={() => open(Math.max(0, activeIndex - 1))}
                  disabled={activeIndex === 0}
                  className="inline-flex items-center justify-center min-w-11 h-11 px-4 border border-rule rounded text-ink hover:bg-surface-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Previous era"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => open(Math.min(journey.length - 1, activeIndex + 1))}
                  disabled={activeIndex === journey.length - 1}
                  className="inline-flex items-center justify-center min-w-11 h-11 px-4 border border-rule rounded text-ink hover:bg-surface-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Next era"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

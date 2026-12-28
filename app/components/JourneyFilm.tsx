"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { film } from "../lib/journey";

/**
 * The cover is a real link to the film, so it still works without scripts or in a new tab. A plain click plays the
 * film in place, with sound. Nothing of the video downloads before that, and the cover returns when it ends.
 */
export default function JourneyFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = (event: React.MouseEvent) => {
    const video = videoRef.current;
    if (!video || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setPlaying(true);
    // Started inside the click itself: phones refuse sound otherwise. If it is refused anyway, the controls are there.
    video.play().catch(() => {});
    video.focus({ preventScroll: true });
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        controls={playing}
        playsInline
        preload="none"
        tabIndex={playing ? 0 : -1}
        aria-hidden={!playing}
        aria-label="A film through our four schools, rebuilt in 3D"
        onEnded={() => { if (!document.fullscreenElement) setPlaying(false); }}
        className="absolute inset-0 h-full w-full"
      >
        <source src={film.videoSmall} media="(max-width: 800px)" type="video/mp4" />
        <source src={film.video} type="video/mp4" />
      </video>
      {!playing && (
        <a href={film.video} onClick={play} className="group absolute inset-0 block focus-visible:-outline-offset-4">
          <Image src={film.poster} alt={film.alt} fill sizes="(max-width: 1360px) 100vw, 1280px" className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.02]" />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/90 via-black/65 via-35% to-transparent to-75% sm:from-black/85 sm:via-black/40 sm:via-25% sm:to-60%" />
          <span className="absolute bottom-4 left-4 flex items-center gap-4 sm:bottom-8 sm:left-8 sm:gap-5">
            <span aria-hidden="true" className="flex size-13 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition-colors group-hover:bg-accent-hover sm:size-18">
              <svg viewBox="0 0 12 12" fill="currentColor" className="ml-0.5 size-4 sm:size-5"><path d="M1.5 0v12l10-6z" /></svg>
            </span>
            <span>
              <span className="block font-headline text-2xl font-semibold uppercase leading-none text-ink sm:text-4xl">Watch the film</span>
              <span className="mt-1.5 block text-sm text-ink">{film.seconds} seconds, with music</span>
            </span>
          </span>
        </a>
      )}
    </div>
  );
}

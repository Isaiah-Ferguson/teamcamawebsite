"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; mobileSrc: string; poster: string };

/**
 * Silent looping background video for a page header. It is decoration: the
 * poster stands in until playback starts, and playback never starts for
 * visitors who ask for reduced motion or data saving. The button satisfies
 * WCAG 2.2.2 (a way to pause motion that lasts longer than five seconds).
 */
export default function HeaderVideo({ src, mobileSrc, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stoppedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not write the muted attribute into server HTML, and browsers
    // only allow unprompted playback of muted video.
    video.muted = true;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) {
      stoppedByVisitor.current = true;
      return;
    }
    // Play only while the header is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (stoppedByVisitor.current) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.1 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      stoppedByVisitor.current = false;
      video.play().catch(() => {});
    } else {
      stoppedByVisitor.current = true;
      video.pause();
    }
  }

  return <>
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      disableRemotePlayback
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    >
      <source src={mobileSrc} type="video/mp4" media="(max-width: 767px)" />
      <source src={src} type="video/mp4" />
    </video>
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause background video" : "Play background video"}
      className="absolute z-10 bottom-4 right-3 md:right-4 grid h-11 w-11 place-items-center rounded-full border border-rule-strong bg-background/60 text-ink hover:bg-ink hover:text-background transition-colors"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
        {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l10 6-10 6z" />}
      </svg>
    </button>
  </>;
}

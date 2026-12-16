"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { HeroLoop } from "../lib/programs";

/** The title's small recoil each time the kick or throw lands. */
const recoil: [Keyframe[], KeyframeAnimationOptions] = [
  [{ transform: "scale(1.05)" }, { transform: "scale(1)" }],
  { duration: 520, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" },
];

/** Visitors who ask their browser to save data get the still opening frame; the control still starts the loop. */
const savesData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * Which part of the footage shows. A phone's header is tall and narrow, so there the footage keeps to the top
 * three fifths and fades out behind the copy (.loop-hero-film); filling it would leave a third of the picture.
 * A desktop band is short and wide, so only about two thirds of the frame's height fits. Where each program's
 * footage is worth looking at is its own business: see `view` in programs.ts.
 */
const picture = "loop-hero-film absolute inset-x-0 top-0 h-3/5 w-full object-cover object-[var(--view-x)_50%] min-[560px]:h-full sm:object-[50%_12%] lg:object-[50%_max(var(--view-top),100%)]";
/** The cut-out and the outlined title are in two layers; both start this far down, below the breadcrumb and the kicker, so they line up exactly. */
const titleTop = "pt-22 sm:pt-18";

/**
 * A program page's opening: a band of silent training footage under the nav,
 * with the page copy below it. A dark plate covers the footage with the program
 * name cut out of it, so at first the picture shows only inside the letters.
 * When the kick or throw lands the plate lifts: the whole frame shows, dimmed, and the
 * letters stay as clear windows. The loop plays only while it is on screen, has
 * its own pause control, and gives way to one still frame when the visitor has
 * motion turned off.
 */
export default function ActionHero({ loop, kicker, lede, breadcrumb, children }: {
  loop: HeroLoop;
  /** Small line above the title, in two parts: what the program is, then where. */
  kicker: [string, string];
  /** The paragraph under the title. */
  lede: string;
  /** The trail on the top line of the footage. */
  breadcrumb: React.ReactNode;
  /** The buttons beside the paragraph. */
  children: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  // The control reads "Pause" from the start and changes only once the loop is known to be standing still.
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);

  // Watch the loop frame by frame so the plate lifts on the moment itself.
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const byFrame = typeof video.requestVideoFrameCallback === "function";
    let last = 0;
    let request = 0;
    const watch = () => {
      const now = video.currentTime;
      if (last < loop.hit && now >= loop.hit) {
        setOpen(true);
        section.querySelectorAll("[data-word]").forEach(word => word.animate(...recoil));
      }
      last = now;
      request = byFrame ? video.requestVideoFrameCallback(watch) : requestAnimationFrame(watch);
    };
    watch();
    // If the loop never starts (autoplay refused, a slow connection), don't leave the frame dark.
    const stalled = setTimeout(() => { if (video.currentTime < 0.05) setOpen(true); }, 2500);
    const overdue = setTimeout(() => setOpen(true), 6000);
    return () => {
      if (byFrame) video.cancelVideoFrameCallback(request); else cancelAnimationFrame(request);
      clearTimeout(stalled);
      clearTimeout(overdue);
    };
  }, [loop.hit]);

  // Play only while the hero is on screen and the visitor has not paused it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Browsers only start a loop by themselves when it is muted; make sure of it before asking.
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused && !savesData()) video.play().catch(() => setStopped(true));
      else {
        video.pause();
        setStopped(true);
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setPaused(false);
      // Started here, by hand, in case the browser refused to start the loop by itself.
      video.play().catch(() => {});
    } else {
      setPaused(true);
      video.pause();
    }
  };

  const shared = { alt: loop.alt, fill: true, sizes: "100vw" } as const;
  const { props: poster } = getImageProps({ ...shared, src: loop.poster, loading: "eager", fetchPriority: "high" });
  const { props: still } = getImageProps({ ...shared, src: loop.still });
  const fit = { "--fit-line": loop.fit.line, "--fit-stacked": loop.fit.stacked, "--fit-indent": loop.fit.indent } as React.CSSProperties;
  // 56.25 is the footage's height when it is as wide as the screen, in vw.
  const view = { "--view-x": loop.view.x, "--view-top": `${-56.25 * loop.view.top}vw`, "--view-light": loop.view.light } as React.CSSProperties;
  const word = (stop?: string) => <span data-word className="inline-block">
    {loop.lines[0]}<span className={loop.lines[1] && "block min-[480px]:inline"}>{loop.lines[1]}<span className={stop}>.</span></span>
  </span>;

  return <section ref={sectionRef} style={view} className="relative isolate flex min-h-(--page-intro-height) flex-col overflow-hidden border-b border-rule bg-background pt-18 md:pt-20">
    <div className="absolute inset-x-0 top-18 bottom-0 isolate -z-10 overflow-hidden md:top-20">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={still.srcSet} sizes={still.sizes} />
        <img {...poster} alt={loop.alt} className={picture} />
      </picture>
      <video ref={videoRef} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setStopped(false)} onPause={() => setStopped(true)} className={`${picture} motion-reduce:hidden`}>
        <source src={loop.videoSmall} media="(max-width: 800px)" type="video/mp4" />
        <source src={loop.video} type="video/mp4" />
      </video>
      {/* Film grain on the picture, under the plate, so the black of the opening stays clean. */}
      <span aria-hidden="true" className="loop-hero-grain pointer-events-none absolute inset-0" />

      <div aria-hidden="true" className="loop-hero-plate absolute inset-0">
        {/* Until that moment, the plate is solid black and only the letters let the picture through. */}
        {!open && <span data-loop-hero-shutter="" className="absolute inset-0 bg-black motion-reduce:hidden" />}
        <div className={`site-container @container relative ${titleTop}`} style={fit}>
          <p className="loop-hero-word">{word()}</p>
        </div>
      </div>
    </div>

    {/* The breadcrumb and the pause control share the top line of the footage. On a phone the control is its icon alone,
        with a full-size touch area reaching back over the end of the trail, so the longest trail stays on one line. */}
    <div className="site-container absolute inset-x-0 top-18 flex h-11 items-center justify-between gap-4 md:top-20">
      {breadcrumb}
      <button type="button" data-loop-hero-toggle="" onClick={toggle} aria-label={stopped ? "Play the background video" : "Pause the background video"} className="inline-flex h-11 shrink-0 items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-ink uppercase max-sm:-ml-8 max-sm:min-w-11 max-sm:justify-end motion-reduce:hidden">
        <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor" aria-hidden="true"><path d={stopped ? "M1.5 0v12l10-6z" : "M1 0h3.5v12H1zM7.5 0H11v12H7.5z"} /></svg>
        <span className="max-sm:hidden">{stopped ? "Play" : "Pause"}</span>
      </button>
    </div>

    <div className={`site-container ${titleTop} ${open ? "" : "motion-safe:[--outline:0.38]"}`}>
      <div className="@container relative" style={fit}>
        {/* On a phone the two parts stack, the dot between them goes, and the rule keeps to the first line. */}
        <p className="eyebrow absolute inset-x-0 bottom-full mb-2.5 flex items-center gap-3.5 text-ink before:h-px before:w-7 before:shrink-0 before:bg-rule-strong max-sm:items-start max-sm:before:mt-[0.7em]">
          <span>{kicker[0]}<span className="max-sm:hidden"> · </span><span className="max-sm:block">{kicker[1]}</span></span>
        </p>
        <h1 className="loop-hero-word loop-hero-outline">{word("text-primary [-webkit-text-stroke:0]")}</h1>
      </div>
    </div>

    <div className="site-container mt-auto flex flex-col justify-between gap-5 pt-3 pb-5 lg:flex-row lg:items-end lg:gap-7">
      <p className="max-w-xl lg:max-w-2xl text-base leading-relaxed text-ink sm:text-lg">{lede}</p>
      {children}
    </div>
    {/* Without scripts nothing can lift the plate, so it starts lifted. */}
    <noscript><style>{"[data-loop-hero-shutter],[data-loop-hero-toggle]{display:none}.loop-hero-outline{--outline:.85}"}</style></noscript>
  </section>;
}

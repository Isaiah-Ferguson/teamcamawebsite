import Image from "next/image";

/**
 * One black-and-white photo on the empty side of a page's opening. On a wide
 * screen it fills the right and fades out before the copy; on a phone it shows
 * in the gap between the title and the text. The fades are in globals.css
 * (.page-intro-photo). The section around it needs `relative isolate overflow-hidden`.
 */
export default function PageIntroPhoto({ src, alt, framing }: {
  src: string;
  alt: string;
  /** Tailwind object-position classes: which part of the photo to keep at each width. */
  framing: string;
}) {
  return <div className="page-intro-photo">
    <Image src={src} alt={alt} fill sizes="(max-width: 767px) 160vw, 60vw" loading="eager" fetchPriority="high" className={`object-cover ${framing}`} />
  </div>;
}

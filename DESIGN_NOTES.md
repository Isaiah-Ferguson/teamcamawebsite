# Team Cama — local design trial

## Direction

Longbow's condensed display typography, Fallen Samurai's restrained black/red
contrast, and 361° QuikFoam's athletic editorial energy. Real academy photography
is retained. Off-white text, quieter neutral surfaces, consistent controls, and
shorter mobile sections replace the dusty-pink treatment.

## Changed

- Clearer home-page offering and free-class action; native anchor navigation.
- Responsive menu and shared native dialogs (focus containment, Escape, backdrop
  dismissal, and focus restoration). The former custom dialog hook was replaced.
- Visible weekly schedule, one shared source for program data, and beginner FAQs.
- Confirmed Taekwondo kids and adult times published on every schedule.
- Each program page opens on a silent training loop with the program name cut
  out of it, in place of the plain heading (see Hero loops).
- Photos served from the repo instead of Azure blob storage; 14 new photos added
  to the gallery and the mislabeled no-gi photo moved from Muay Thai to Jiu-Jitsu.
- One shared inquiry form with program preselection, an explicitly labeled email
  draft action, copy fallback, and no false delivery claim.
- Contact form before location information on mobile.
- Gallery with landscape-friendly group photos and dark, legible photo viewer.
- Server-rendered pages and route metadata. The unused About metadata file was
  replaced by an export in the actual page.
- Instructor names, roles, photos, and existing biographies retained. Empty bios
  are simply omitted instead of displaying an unfinished notice.

## SEO structure

- Each discipline has its own indexable page under `/classes/<slug>`
  (`brazilian-jiu-jitsu`, `muay-thai`, `taekwondo`), rendered from
  `app/classes/[slug]/page.tsx` with the copy, schedule, coaches, photos, and
  FAQ in `app/lib/programs.ts`. Taekwondo keeps the old site's exact path.
- `app/lib/site.ts` is the single source of truth for the canonical origin
  (`https://www.teamcama.com`), business name, address, phone, hours, and
  socials. Every page, the footer, the sitemap, robots, and the JSON-LD read
  from it. Keep it identical to the Google Business Profile.
- `app/lib/redirects.ts` maps every URL from the old site's sitemap to its new
  page. `next.config.ts` serves them as permanent (308) redirects. The test
  suite fails if any old URL would 404.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`.
  Non-production Vercel deployments get `Disallow: /`.
- Every page sets a canonical URL. The root layout renders a
  `SportsActivityLocation` / `LocalBusiness` JSON-LD block; each discipline page
  adds a `Service` block and breadcrumbs. Validate at
  https://validator.schema.org after deploying.

## Launch checklist

Status on 2026-09-15: both `teamcama.com` and `www.teamcama.com` are already
added to the Vercel project. DNS still points at IONOS (A records
74.208.236.117 / 74.208.236.233), and the domain also carries IONOS mail
records (MX + SPF), so only the two web records get changed, never the
nameservers. The Google listing shows "Own this business?", so it is unclaimed.
The owner-facing walkthrough lives in the "Team Cama Launch Guide" artifact.

1. Owner reviews the discipline page copy in `app/lib/programs.ts`.
2. Owner (IONOS): change the `@` and `www` A records to Vercel's `76.76.21.21`
   (or set `www` to the CNAME Vercel shows). Leave MX and TXT records alone.
3. Isaiah (Vercel): confirm both domains read Valid Configuration, set the bare
   domain to redirect to `www`, remove the stale `NEXT_PUBLIC_SITE_URL`
   variable, set `CANONICAL_HOST_LIVE=1`, redeploy. Confirm
   `https://www.teamcama.com/classes/jiu-jitsu/` reaches the Brazilian
   Jiu-Jitsu page with a 308.
4. Isaiah: verify the site in Google Search Console with the meta-tag method
   (`verification.google` in the root layout metadata), submit
   `https://www.teamcama.com/sitemap.xml`, request indexing for the home page
   and the three discipline pages.
5. Owner (Google Business Profile): claim the 8855 Thornton Rd listing with the
   gym's Google account, add the discipline categories, services, photos,
   hours, and the new website URL. Report any duplicate listing as a duplicate
   of the 8855 one.
6. Owner: fix the old addresses on Yelp (5638 N Pershing), WellnessLiving
   (8909 Thornton Rd #2), and MapQuest; check Facebook.
7. After a week live, owner cancels only the IONOS website builder, keeping
   the domain (renews 2026-12-09) and any @teamcama.com mailbox.

## Still needs owner input before launch

- Supply biographies for Samantha Bautista and Jay. Jay's portrait is only
  265px wide; a larger photo would look sharper on the coach cards.
- Christian Orellana's bio calls him the current heavyweight Muay Thai
  champion without naming the organization or title; add it when known.
- Configure an email delivery provider if inquiries should send within the site.
  Until then, the form only prepares an email draft.
- Nothing has been published or pushed.

## Photos

- Full-size originals live in `originals/` (gitignored), sorted into `gallery/`,
  `coaches/`, `programs/`, `journey/`, and `brand/`. The repo only holds the
  web-sized copies in `public/images/`, generated by `npm run images`
  (`scripts/optimize-images.mjs`: EXIF-rotated, at most 2400px on the long
  edge, progressive JPEG, PNG kept only when a file is actually transparent).
- To add a gallery photo: drop it in `originals/gallery/` named
  `[YYYY-]<category>-<description>.jpg` (categories: competition, training,
  team, events, black-belts), run `npm run images`, optionally add a caption in
  `app/lib/gallery.ts`, and commit `public/images/`. The gallery page reads the
  folder at build time, so no code change is needed.
- Coach portraits and program hero photos are referenced by path from
  `app/lib/instructors.ts` and `app/lib/programs.ts`. Other pages reuse gallery photos by path. The test suite
  fails if any referenced image is missing or any gallery file is misnamed.
- The Azure blob container is no longer referenced anywhere and can be retired.

## Our journey (Our Story page)

- One 42-second film through the four schools, then the story of each year. It
  replaced the year picker with 3D models and walk-through videos.
- The film is made in the `team-cama-edit` Remotion project
  (`node scripts/story-render.mjs --short`). The site carries two H.264 copies,
  1080p and 720p for phones, both under 10 MB with the index first. They are
  listed in `app/lib/journey.ts`.
- The cover is a link to the film that plays it in place, with sound. Nothing
  downloads until someone clicks.

## Page openings

- Every page except home opens at one height, `--page-intro-height` in
  `app/globals.css`, taken from the Classes page because it holds the most. It
  changes with the screen width, never from page to page.
- The eyebrow and title start at the same spot on each page and the rest sits on
  the bottom edge (`mt-auto`), so a page with less copy has more air between the
  two. Breadcrumbs sit above the eyebrow, outside the flow.
- It is a minimum height: longer copy would make that page taller than the rest.
  After changing an opening's words, compare the pages on a phone and at 1024px,
  where the fit is tightest.

- Gallery and Visit us each have one photo on the empty side of their opening
  (`app/components/PageIntroPhoto.tsx`, fades in `.page-intro-photo`). On a wide
  screen it fills the right and fades out before the copy; on a phone it shows
  between the title and the text. One photo per page, always black and white and
  still: motion belongs to the program pages. Pick a photo with one clear subject
  and open space around it, and nothing bright behind the eyebrow or the copy.
  Direction: IZANAMI and Lama Lama (one photograph, one statement).
- Classes opens with three slanted photos, one per program, that link to the
  program pages (`app/components/DisciplinePanels.tsx`, slant in
  `.discipline-panels`). From 768px they stand down the right; below that they
  are a strip between the title and the text. Use photos that are not further
  down the page. The title crosses the first one, so it is kept darker, and its
  crest sits just under the words.

## Hero loops

- Each program page opens on a five-second silent loop
  (`app/components/ActionHero.tsx`, settings in each program's `heroLoop` in
  `app/lib/programs.ts`). The footage shows only inside the title until the
  moment lands (a kick, a throw); then the whole frame opens and the title
  recoils, on every loop. The loop pauses off screen and has its own pause
  control. With reduced motion there is no video, just a still of the moment;
  with data saving on, the opening frame shows and the control starts the loop.
- Direction: Slowly but Surely's picture-filled type and The Edge's full-width
  condensed word, inside the palette above. The footage is graded black and
  white in CSS (`.loop-hero-film`), like the home and About hero photos, with a
  light grain over it, so the only colour is the full stop. The files stay in
  colour: remove that rule's filter to see them as shot.
- The Jiu-Jitsu and Muay Thai clips are in `public/videos/programs/`, 720p with a
  360p copy for phones, with their poster and still in `public/images/programs/`.
  `npm run videos` (`scripts/make-header-videos.mjs`, needs ffmpeg) cuts them
  from the finished wide class videos, which stay outside the repo. To pick
  another moment, edit `from` and `still` in the script, rerun, and update `hit`.
- Taekwondo uses its own 1080p clip, `public/videos/taekwondo-hero-loop.mp4`. The
  `taekwondo` files that the script makes in `public/videos/programs/` are not
  shown anywhere at present.
- Clips must be web encodes: H.264, no audio track, index first
  (`ffmpeg -movflags +faststart`), under 3 MB. Never commit a camera original.
  The test suite checks size, audio, index order, and that `hit` falls inside
  the clip.
- `fit` holds three measurements of the title in ems of Barlow Condensed 700,
  taken from the ink of the letters: its width on one line, the wider line when
  it stacks on a phone, and the gap before the first letter. Measure them again
  in the browser if the name or the typeface changes. Muay Thai is the
  exception: filling the column would make it too tall for the header, so on one
  wide line it is set at Taekwondo's size.
- `view` frames and lights each clip: where a phone looks, how far down a desktop
  band starts (only about two thirds of the frame's height fits), and a
  brightness. Pale mats need a low one, or the letters go solid white.
- The opening is as tall as every other page's (see Page openings), with the
  footage filling it below the nav and the copy set over the picture's dark lower
  edge. On a phone the footage keeps to the top three fifths and fades out.

## Generated social card

Asset: public/og.png. Generated with built-in ImageGen; no gym photographs were
generated or altered.

Prompt: landscape typography-led Team Cama editorial card, condensed uppercase,
near-black #131412, off-white #f3f0e7, vermilion #f04b3e, subtle photocopied grain,
and thin rules. Exact text: “TEAM CAMA”, “BRAZILIAN JIU-JITSU · MUAY THAI ·
TAEKWONDO”, “STOCKTON, CALIFORNIA”, “EST. 2011”. No people, invented logos, or
additional text.

## Checks

Run npm test for draft encoding, shared schedule data, discipline page metadata,
legacy redirect coverage, and text contrast.
Run npm run lint and npm run build for application checks.
This implementation pass did not include a fresh browser interaction test.

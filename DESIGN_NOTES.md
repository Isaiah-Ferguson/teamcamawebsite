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
- Coach portraits, program hero photos, and journey photos are referenced by
  path from `app/lib/instructors.ts`, `app/lib/programs.ts`, and
  `app/lib/journey.ts`. Other pages reuse gallery photos by path. The test suite
  fails if any referenced image is missing or any gallery file is misnamed.
- The Azure blob container is no longer referenced anywhere and can be retired.

## Header videos

- Each discipline page opens on a silent, looping video behind its heading
  (`app/components/HeaderVideo.tsx`, paths from `headerVideo()` in
  `app/lib/programs.ts`). Files live in `public/videos/programs/`:
  `<slug>.mp4` (720p) and `<slug>-mobile.mp4` (360p, served under 768px), with
  the first frame as `public/images/programs/<slug>-video-poster.jpg`.
- `npm run videos` (`scripts/make-header-videos.mjs`, needs ffmpeg) cuts them
  from the finished wide class videos, which stay outside the repo. Each loop
  is one five-second moment (a throw, a kick exchange, a sparring kick), kept
  short on purpose so the page stays light: under 1 MB at 720p, under 0.5 MB
  for phones. Its last frames dissolve into its first. To pick another moment,
  edit `from` in the script and rerun.
- The hero holds only the video and the discipline's name, centered. The name
  is see-through: a grey layer with `mix-blend-mode: multiply` dims the video
  everywhere except the white letters (`.name-hero-cutout` in `globals.css`),
  and an outlined copy on top is the real `<h1>`. A darker grey dims the video
  more; `#131412` would show it through the letters only.
- The breadcrumb, the focus line, and the free-class and class-times buttons
  sit in a row directly under the hero. The description paragraph is no longer
  shown on this page; the "About the program" copy follows.
- Playback starts only while the header is on screen, and never for visitors
  who ask for reduced motion or data saving; they see the poster. The round
  button in the header's corner pauses and resumes it.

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

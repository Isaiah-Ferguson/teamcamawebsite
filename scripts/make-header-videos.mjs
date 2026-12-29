// Cuts the silent, looping header video for each discipline page out of the
// finished wide class videos (the FilmCraft exports), which are too large to
// keep in the repo. Needs ffmpeg on the PATH.
//
//   npm run videos                 uses the default source folder below
//   npm run videos -- "D:\\Exports"  uses another folder
//
// Each loop is one five-second moment, kept short so the page stays light. Its
// last frames dissolve into its first, so the loop has no visible jump, and the
// poster is the loop's first frame, so nothing shifts when playback starts.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDir = process.argv[2] ?? join(homedir(), "Videos", "Team Cama 60s Videos", "FilmCraft");
const publicDir = fileURLToPath(new URL("../public/", import.meta.url));

// `from` is where the moment starts, in seconds into the source video. Stay
// inside one shot. Keep the slug equal to the program's slug. `still` is the
// moment, in seconds into the finished loop, shown when motion is turned off.
const loops = [
  // Gi throw: grips, step in, the landing, and the pin.
  { slug: "brazilian-jiu-jitsu", source: "Team Cama BJJ 60s v2 - Horizontal 16x9 (FilmCraft).mp4", from: 15.4, still: 2.98 },
  // Sparring in shin guards: two exchanges of kicks.
  { slug: "muay-thai", source: "Team Cama Muay Thai 60s - Horizontal 16x9 (FilmCraft).mp4", from: 6.4, still: 4 },
  // Off, so it makes no unused files: the Taekwondo page opens on its own clip, public/videos/taekwondo-hero-loop.mp4.
  // Adult sparring: the spinning kick close to the camera, then a second kick.
  // { slug: "taekwondo", source: "Team Cama Taekwondo 60s v2 - Horizontal 16x9 (FilmCraft).mp4", from: 39.9 },
];

const seconds = 5;

// Wide screens get 720p; phones get 360p, about a third of the download.
const sizes = [
  { suffix: "", width: 1280, crf: 27, maxrate: "1300k" },
  { suffix: "-mobile", width: 640, crf: 28, maxrate: "450k" },
];

const dissolve = 0.4;

function ffmpeg(args) {
  execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
}

mkdirSync(join(publicDir, "videos", "programs"), { recursive: true });

for (const loop of loops) {
  const source = join(sourceDir, loop.source);
  if (!existsSync(source)) {
    console.error(`Missing source video: ${source}`);
    process.exitCode = 1;
    continue;
  }
  const length = seconds + dissolve;
  for (const size of sizes) {
    const output = join(publicDir, "videos", "programs", `${loop.slug}${size.suffix}.mp4`);
    const filter = [
      `[0:v]fps=24000/1001,scale=${size.width}:-2:flags=lanczos,split[a][b]`,
      `[a]trim=start=${dissolve}:end=${length},setpts=PTS-STARTPTS[body]`,
      `[b]trim=start=0:end=${dissolve},setpts=PTS-STARTPTS[head]`,
      `[body][head]xfade=transition=fade:duration=${dissolve}:offset=${(length - 2 * dissolve).toFixed(3)},format=yuv420p[out]`,
    ].join(";");
    ffmpeg([
      "-ss", String(loop.from), "-t", String(length), "-i", source,
      "-filter_complex", filter, "-map", "[out]", "-an",
      "-c:v", "libx264", "-preset", "slow", "-profile:v", "high", "-crf", String(size.crf),
      "-maxrate", size.maxrate, "-bufsize", "2600k", "-g", "48", "-movflags", "+faststart",
      output,
    ]);
    console.log(`${Math.round(statSync(output).size / 1024)} KB  ${output}`);
  }
  const poster = join(publicDir, "images", "programs", `${loop.slug}-video-poster.jpg`);
  ffmpeg(["-i", join(publicDir, "videos", "programs", `${loop.slug}.mp4`), "-frames:v", "1", "-q:v", "3", poster]);
  console.log(`poster   ${poster}`);
  if (loop.still) {
    const still = join(publicDir, "images", "programs", `${loop.slug}-video-still.jpg`);
    ffmpeg(["-ss", String(loop.still), "-i", join(publicDir, "videos", "programs", `${loop.slug}.mp4`), "-frames:v", "1", "-q:v", "3", still]);
    console.log(`still    ${still}`);
  }
}

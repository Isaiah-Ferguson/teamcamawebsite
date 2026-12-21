export type JourneyEra = {
  year: string;
  label: string;
  description: string;
  /** The school from above with the roof off: a self-contained page, built in the team-cama-3d repo (web/build.mjs --mini). */
  model: string;
  /** A short, silent walk through the school (film/walks.json in team-cama-3d). */
  walk: { video: string; poster: string };
};

export const journey: JourneyEra[] = [
  {
    year: "2011",
    label: "San Juan Avenue",
    description:
      "Concepcion Academy of Martial Arts opened its doors in Stockton inside a small former auto-body garage near the Delta. Hot summers, cold winters, far from perfect. It built a tough, disciplined training environment that shaped who we are today.",
    model: "/3d/mini/san-juan.html",
    walk: { video: "/videos/schools/san-juan-walk.mp4", poster: "/images/schools/san-juan-walk.webp" },
  },
  {
    year: "2013",
    label: "Pershing Avenue",
    description:
      "As the community grew, we outgrew the garage on San Juan Avenue and moved to Pershing. With more space came more students, stronger connections, and a growing reputation for dedication and discipline.",
    model: "/3d/mini/pershing.html",
    walk: { video: "/videos/schools/pershing-walk.mp4", poster: "/images/schools/pershing-walk.webp" },
  },
  {
    year: "2016",
    label: "Thornton Road, 8909",
    description:
      "In 2016 we took another step forward and moved to Thornton Road. With upgraded mats and better equipment, we elevated our training experience while staying true to the same hard work, respect, and intensity that built our foundation.",
    model: "/3d/mini/8909-thornton.html",
    walk: { video: "/videos/schools/8909-thornton-walk.mp4", poster: "/images/schools/8909-thornton-walk.webp" },
  },
  {
    year: "Present",
    label: "Thornton Road, 8855",
    description:
      "We moved into our largest facility yet, marking a new era for the academy. With more space to grow, train, and build community, we keep carrying forward the same spirit that started in that small garage back in 2011.",
    model: "/3d/mini/8855-thornton.html",
    walk: { video: "/videos/schools/8855-thornton-walk.mp4", poster: "/images/schools/8855-thornton-walk.webp" },
  },
];

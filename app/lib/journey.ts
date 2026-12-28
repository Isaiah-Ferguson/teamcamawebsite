/** The film that opens Our journey: the four past and present schools rebuilt in 3D, one after another. */
export const film = {
  video: "/videos/four-schools.mp4",
  /** The lighter copy phones get. */
  videoSmall: "/videos/four-schools-720.mp4",
  poster: "/images/journey/four-schools.jpg",
  alt: "The San Juan Avenue garage rebuilt in 3D, with morning light pouring across the mats through the open roll-up door",
  seconds: 42,
};

export type JourneyEra = { year: string; label: string; description: string };

export const journey: JourneyEra[] = [
  {
    year: "2011",
    label: "San Juan Avenue",
    description:
      "Concepcion Academy of Martial Arts opened its doors in Stockton inside a small former auto-body garage near the Delta. Hot summers, cold winters, far from perfect. It built a tough, disciplined training environment that shaped who we are today.",
  },
  {
    year: "2013",
    label: "Pershing Avenue",
    description:
      "As the community grew, we outgrew the garage on San Juan Avenue and moved to Pershing. With more space came more students, stronger connections, and a growing reputation for dedication and discipline.",
  },
  {
    year: "2016",
    label: "Thornton Road, 8909",
    description:
      "In 2016 we took another step forward and moved to Thornton Road. With upgraded mats and better equipment, we elevated our training experience while staying true to the same hard work, respect, and intensity that built our foundation.",
  },
  {
    year: "Present",
    label: "Thornton Road, 8855",
    description:
      "We moved into our largest facility yet, marking a new era for the academy. With more space to grow, train, and build community, we keep carrying forward the same spirit that started in that small garage back in 2011.",
  },
];

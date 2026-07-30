export type NewsItem = {
  date: string;
  isoDate: string;
  title: string;
  caption: string;
  image?: string;
  visual: "site" | "calibration" | "discussion" | "lattice" | "meeting" | "field";
};

export const news: NewsItem[] = [
  {
    date: "15 JUL 2026",
    isoDate: "2026-07-15",
    title:
      "Welcome to the new MechWave Lab website, where we will share our research activities and laboratory updates.",
    caption: "Launch artwork for the new MechWave Lab website.",
    image: "/og.png",
    visual: "site",
  },
  {
    date: "28 JUN 2026",
    isoDate: "2026-06-28",
    title:
      "Our team completed a new round of calibration tests for a programmable mechanical-wave platform.",
    caption: "Experimental setup during system calibration.",
    visual: "calibration",
  },
  {
    date: "19 MAY 2026",
    isoDate: "2026-05-19",
    title:
      "We held an internal discussion on exceptional points and directional wave transport in non-Hermitian systems.",
    caption: "Notes and sketches from the group discussion.",
    visual: "discussion",
  },
  {
    date: "12 APR 2026",
    isoDate: "2026-04-12",
    title:
      "A prototype mechanical lattice was assembled for preliminary measurements of localized wave modes.",
    caption: "Close-up view of the prototype lattice.",
    visual: "lattice",
  },
  {
    date: "21 MAR 2026",
    isoDate: "2026-03-21",
    title:
      "Group members shared recent ideas on topological mechanics during our weekly research meeting.",
    caption: "A snapshot from the weekly lab meeting.",
    visual: "meeting",
  },
  {
    date: "10 FEB 2026",
    isoDate: "2026-02-10",
    title:
      "We tested a new visualization workflow for presenting simulated and measured wave fields.",
    caption: "Example visualization of a mechanical wave field.",
    visual: "field",
  },
];

export const research = [
  {
    number: "01",
    slug: "dynamics",
    title: "Non-Hermitian Wave Dynamics",
    summary:
      "We study waves in the presence of loss, gain, non-reciprocity, and environmental coupling. Our work explores exceptional points, asymmetric mode coupling, wave localization, and unconventional transport through theory and experiment.",
    tags: [
      "Exceptional points",
      "Non-reciprocity",
      "Wave localization",
    ],
  },
  {
    number: "02",
    slug: "topology",
    title: "Topological Mechanics",
    summary:
      "We investigate how topology shapes the motion of mechanical structures and protects selected modes against perturbations, with a focus on boundary states, higher-order topology, and their interplay with non-Hermitian dynamics.",
    tags: ["Edge states", "Higher-order topology", "Metamaterials"],
  },
  {
    number: "03",
    slug: "programmable",
    title: "Programmable Wave Platforms",
    summary:
      "We develop reconfigurable experimental platforms whose interactions, boundaries, and dissipation can be controlled in real time—turning abstract physical ideas into adaptable strategies for steering, switching, localization, and sensing.",
    tags: ["Active control", "Reconfigurable lattices", "Wave engineering"],
  },
];

export type Member = {
  name: string;
  role: string;
  initials: string;
  bio: string;
  note?: string;
};

export const peopleGroups: { title: string; members: Member[] }[] = [
  {
    title: "Principal Investigator",
    members: [
      {
        name: "Dr. Evelyn Hart",
        role: "Principal Investigator",
        initials: "EH",
        bio: "Leads the group’s research on non-Hermitian wave physics, mechanical metamaterials, and programmable control of complex wave systems.",
      },
    ],
  },
  {
    title: "Postdoctoral Researchers",
    members: [
      {
        name: "Dr. Maya Chen",
        role: "Postdoctoral Researcher",
        initials: "MC",
        bio: "Works on experimental non-Hermitian lattices, exceptional-point dynamics, and precision wave measurements.",
      },
      {
        name: "Dr. Julian Okafor",
        role: "Postdoctoral Researcher",
        initials: "JO",
        bio: "Studies topological mechanical systems and the interaction between topology, dissipation, and non-reciprocity.",
      },
    ],
  },
  {
    title: "PhD Students",
    members: [
      {
        name: "Lina Park",
        role: "PhD Candidate",
        initials: "LP",
        bio: "Develops programmable mechanical platforms for controlling wave propagation and localization.",
      },
      {
        name: "Theo Alvarez",
        role: "PhD Student",
        initials: "TA",
        bio: "Investigates numerical models of non-Hermitian and topological wave systems.",
      },
    ],
  },
  {
    title: "Master’s Students",
    members: [
      {
        name: "Noor Ibrahim",
        role: "Master’s Student",
        initials: "NI",
        bio: "Works on experimental characterization and visualization of mechanical wave fields.",
      },
    ],
  },
  {
    title: "Other Members",
    members: [
      {
        name: "Dr. Rafael Silva",
        role: "Visiting Researcher",
        initials: "RS",
        bio: "Contributes expertise in instrumentation, computation, fabrication, or collaborative research.",
      },
    ],
  },
  {
    title: "Alumni",
    members: [
      {
        name: "Iris Wang",
        role: "Former Master’s Student",
        initials: "IW",
        bio: "Studied reconfigurable mechanical lattices and is now an R&D engineer in scientific instrumentation.",
        note: "2023–2025",
      },
    ],
  },
];

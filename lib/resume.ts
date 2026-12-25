export type ResumeRole = {
  title: string;
  /** One display line, or several when one employer covers more than one engagement. */
  period: string | string[];
  bullets: string[];
};

const hedraBullets = [
  "Prototyped, designed, and shipped new features and flows, including major UX redesigns.",
  "Collaborated closely with engineers, cross-functional teams, and leadership on agentic experiences and video timelines.",
];

const gumroadBullets = [
  "Worked with the CEO to ship features for Gumroad, Flexile, and Helper to millions of users.",
];

const procreateBullets = [
  "Led design for all aspects of user experience for Procreate's digital platforms.",
  "Advised on product design and brand architecture.",
];

const laVisualBullets = [
  "Designed digital products with clients, such as the NFL and the U.S. Department of Education, focusing on brand identity and intuitive UX.",
];

const huemorBullets = [
  "Shipped websites for numerous clients across tech, construction, and many other industries.",
];

/** Public resume. Year ranges only; this stays the default at `/`. */
export const publicExperience: ResumeRole[] = [
  {
    title: "Senior Product Designer at Arena Physica",
    period: "2026 - Present",
    bullets: [
      "Designing Atlas, Arena's EMSI and RF system design tool, including the metagraph canvas, editing workflows, and the shared design system.",
    ],
  },
  {
    title: "Product Designer at Hedra",
    period: "2025 - 2026",
    bullets: hedraBullets,
  },
  {
    title: "Design Engineer at Gumroad (Antiwork)",
    period: "2024 – 2025",
    bullets: gumroadBullets,
  },
  {
    title: "UX/UI Designer at Procreate",
    period: "2023 – 2025",
    bullets: procreateBullets,
  },
  {
    title: "Product Designer at La Visual",
    period: "2022 – 2023",
    bullets: laVisualBullets,
  },
  {
    title: "UI/UX Designer at Huemor",
    period: "2019 – 2022",
    bullets: huemorBullets,
  },
];

/**
 * PERM / immigration copy at `/perm`.
 * Dates are mm/dd/yyyy where a day is documented.
 * Gumroad is one span from the approximate 1099 start (01/15/2024)
 * through the W-2 end (05/31/2025).
 * La Visual end 06/30/2023 is the last day of the soft ~06/2023 window,
 * not a documented separation date. Shown as contract work.
 * Education on /perm is from the CMU Enrollment Verification letter
 * (University Registrar, June 26, 2023): first enrolled 08/31/2015,
 * Bachelor of Science in Information Systems with University Honors
 * conferred 12/19/2018. The public page still shows 2015 - 2018.
 */
export const permExperience: ResumeRole[] = [
  {
    title: "Senior Product Designer at Arena Physica",
    period: "04/27/2026 – Present",
    bullets: [
      "Designing Atlas, Arena's EMSI and RF system design tool, including the metagraph canvas, editing workflows, and the shared design system used across the product.",
    ],
  },
  {
    title: "Product Designer at Hedra",
    period: "07/14/2025 – 04/24/2026",
    bullets: [
      "Designed and shipped new features, flows, and UX for agentic experiences and video timelines.",
    ],
  },
  {
    title: "Design Engineer at Gumroad",
    period: "01/15/2024 – 05/31/2025",
    bullets: gumroadBullets,
  },
  {
    title: "UX/UI Designer at Procreate",
    period: "07/03/2023 – 03/14/2025",
    bullets: procreateBullets,
  },
  {
    title: "Product Designer at La Visual (contract)",
    period: "03/21/2022 – 06/30/2023",
    bullets: laVisualBullets,
  },
  {
    title: "UI/UX Designer at Huemor",
    period: "04/22/2019 – 03/18/2022",
    bullets: huemorBullets,
  },
];

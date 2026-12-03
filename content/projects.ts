// Every project on the site. The home page and the case-study pages both read from here.
// Copy comes from Rafi's CV, portfolio PDF and the earlier case-study sheets — don't invent facts or metrics.

export type Img = { src: string; alt: string; w: number; h: number };

/** How a frame on the home page shows its images. */
export type FrameKind =
  | "cover" // full-bleed slide image
  | "contain" // device mockup on a white background, shown whole
  | "phones"; // 2–3 phone screens side by side

export type Frame = { kind: FrameKind; images: Img[] };

export type Section = {
  id: string;
  title: string;
  body: string[];
  /** Landscape images stack (two become a pair); portrait images line up as phone screens. */
  images?: Img[];
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  tagline: string;
  /** Short paragraph used on the home page and as the case-study overview. */
  summary: string;
  role: string;
  /** Tech stack, when Rafi also built it. */
  stack?: string;
  scope: string[];
  tags: string[];
  /** First frame is the wide one. */
  media: [Frame, Frame, Frame];
  /** Hero image(s) at the top of the case study. */
  cover: Frame;
  sections: Section[];
};

const img = (src: string, w: number, h: number, alt: string): Img => ({ src, w, h, alt });

const gowes = [
  img("/img/work/gowes-1.webp", 960, 540, "GoWes title slide"),
  img("/img/work/gowes-2.webp", 960, 540, "GoWes presentation slide"),
  img("/img/work/gowes-3.webp", 960, 540, "GoWes presentation slide"),
  img("/img/work/gowes-4.webp", 1844, 1274, "GoWes on iPhone: plan your ride, the route map with NO₂ levels, the launch screen, route recommendations and why a route is recommended"),
  img("/img/work/gowes-5.webp", 2048, 1448, "GoWes final design in Figma: map, plan ride, route options, time filter, onboarding, error alerts and information sheets"),
];
const feelo = [
  img("/img/work/feelo-1.webp", 1920, 1080, "Feelo title slide"),
  img("/img/work/feelo-2.webp", 1920, 1080, "Feelo presentation slide"),
  img("/img/work/feelo-3.webp", 1920, 1080, "Feelo presentation slide"),
  img("/img/work/feelo-4.webp", 1920, 1080, "Feelo’s AI motion detection on iPad: a child pops bubbles and pumps a ball with hand movements"),
  img("/img/work/feelo-5.webp", 2048, 822, "Feelo user flow in Figma, from choosing a story through movement activities to sticker rewards"),
];
const bixbox = {
  2: img("/img/bixbox-2.jpg", 756, 425, "Bixbox dashboard on desktop"),
  3: img("/img/bixbox-3.jpg", 900, 536, "Bixbox interface"),
  4: img("/img/bixbox-4.jpg", 900, 536, "Bixbox interface"),
  5: img("/img/bixbox-5.jpg", 273, 591, "Bixbox on mobile"),
};
const alumni = {
  2: img("/img/alumni-2.jpg", 756, 425, "Alumni UI homepage"),
  3: img("/img/alumni-3.jpg", 900, 536, "Alumni UI page"),
  4: img("/img/alumni-4.jpg", 900, 536, "Alumni UI page"),
  5: img("/img/alumni-5.jpg", 900, 614, "Alumni UI tracer-study statistics"),
};
const gawein = (n: number, w: number, h: number) => img(`/img/gawein-${n}.jpg`, w, h, "GAWE-IN screen");
const wiradha = {
  2: img("/img/wiradha-2.jpg", 768, 432, "Wiradha Information System interface"),
  3: img("/img/wiradha-3.jpg", 768, 453, "Wiradha Information System interface"),
  4: img("/img/wiradha-4.jpg", 768, 432, "Wiradha Information System interface"),
  5: img("/img/wiradha-5.jpg", 768, 432, "Wiradha Information System interface"),
};

export const projects: Project[] = [
  {
    slug: "gowes",
    title: "GoWes",
    client: "Apple Developer Academy",
    year: "2026",
    tagline: "Cleaner cycling routes, powered by AI",
    summary:
      "GoWes is an AI-powered cycling app that helps cyclists make smarter, healthier riding decisions by estimating pollution exposure and recommending cleaner routes based on route, duration and departure time. It is currently limited to Salt Lake City, Utah, where the environmental data for its AI/ML models is available.",
    role: "Product Designer & Developer",
    stack: "SwiftUI",
    scope: ["iOS app", "AI/ML", "Prototyping"],
    tags: ["iPhone", "SwiftUI", "Air quality"],
    media: [
      { kind: "cover", images: [gowes[0]] },
      { kind: "cover", images: [gowes[1]] },
      { kind: "cover", images: [gowes[2]] },
    ],
    cover: { kind: "cover", images: [gowes[0]] },
    // TODO(Rafi): add Research and Process sections (sketches, user testing) when ready.
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "Cyclists often choose routes based on distance, familiarity, or travel time without considering how air pollution may affect their health. However, pollution exposure is difficult to understand because it varies across locations, routes, and departure times, while existing cycling and navigation apps rarely consider these factors together.",
        ],
        images: [gowes[1]],
      },
      {
        id: "objective",
        title: "Objective",
        body: [
          "The goal was to develop an AI-powered cycling experience that helps cyclists make healthier riding decisions by estimating pollution exposure and identifying cleaner routes. GoWes combines route, duration, and departure time with spatiotemporal air-quality data to turn complex pollution information into clear and actionable insights.",
        ],
        images: [gowes[2]],
      },
      {
        id: "results",
        title: "Results",
        body: [
          "GoWes enables cyclists to compare alternative routes based on estimated pollution exposure, understand how departure time affects their exposure, and choose a route that balances travel time with air quality.",
          "The prototype was developed and tested for Salt Lake City, Utah, USA, where the required environmental data was available, with the approach designed to be scalable to other cities as more data becomes accessible.",
        ],
        images: [gowes[3], gowes[4]],
      },
    ],
  },
  {
    slug: "feelo",
    title: "Feelo",
    client: "Apple Developer Academy",
    year: "2026",
    tagline: "Learning emotions through movement",
    summary:
      "An interactive iPad app that helps children aged 3–6 recognise emotions through movement-based scenarios with parental guidance, designed for short play sessions that fit busy family routines.",
    role: "Product Designer & Developer",
    stack: "SwiftUI",
    scope: ["iPad app", "Motion detection", "Usability testing"],
    tags: ["iPad", "Kids", "AI motion"],
    media: [
      { kind: "cover", images: [feelo[0]] },
      { kind: "cover", images: [feelo[1]] },
      { kind: "cover", images: [feelo[2]] },
    ],
    cover: { kind: "cover", images: [feelo[0]] },
    // TODO(Rafi): add the usability-testing setup and findings with families.
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "Parents frequently struggle to comprehend their young children’s feelings, often resulting in the mislabelling of emotions. Because children aged 3–6 have a limited emotional vocabulary, this communication disconnect leads to emotional dysregulation and the loss of crucial moments for early EQ development.",
        ],
        images: [feelo[1]],
      },
      {
        id: "objective",
        title: "Objective",
        body: [
          "The goal was to bridge the emotional communication gap between parents and children by making emotional education highly relatable. We aimed to build a digital solution that translates abstract emotional concepts into engaging, context-driven stories and physical activities that children can naturally understand.",
        ],
        images: [feelo[2]],
      },
      {
        id: "results",
        title: "Results",
        body: [
          "We developed Feelo, an interactive emotion-learning app powered by AI motion detection. By transforming stories into movement-based scenarios, Feelo enables children to recognise emotions through physical play.",
          "Designed for short family routines, the app equips parents with a practical tool to decode their child’s feelings, which was validated through positive hands-on usability testing.",
        ],
        images: [feelo[3], feelo[4]],
      },
    ],
  },
  {
    slug: "bixbox",
    title: "Bixbox",
    client: "APP Group Sinarmas",
    year: "2024",
    tagline: "A B2B platform for packaging",
    summary:
      "Bixbox connects packaging providers with business clients. During my internship I designed end-to-end features such as Credit Limit, Term of Payment and Admin Roles, optimised for desktop and mobile.",
    role: "UI/UX Designer (Intern)",
    scope: ["Feature design", "A/B testing", "Handover"],
    tags: ["B2B", "Web & mobile", "Figma"],
    media: [
      { kind: "contain", images: [bixbox[2]] },
      { kind: "contain", images: [bixbox[3]] },
      { kind: "contain", images: [bixbox[4]] },
    ],
    cover: { kind: "contain", images: [bixbox[2]] },
    // TODO(Rafi): add the problem each feature solved and what the A/B tests showed.
    sections: [
      {
        id: "what-i-did",
        title: "What I did",
        body: [
          "Designed and prototyped Financial Credit Limit, Term of Payment and Admin Role features in Figma and Adobe XD. Ran A/B testing and user-flow analysis for Authentication, Scheduler and Video Call Meeting, iterating with Business Analysts and the CCD division.",
        ],
        images: [bixbox[3], bixbox[4]],
      },
      {
        id: "handover",
        title: "Handover",
        body: [
          "Led documentation and project handover, including user manuals and UI artefacts for QA and developers, and helped keep email templates and social content consistent with the product.",
          "Interfaces were optimised for both desktop and mobile, so business clients get responsive, user-friendly access across devices.",
        ],
        images: [bixbox[5]],
      },
    ],
  },
  {
    slug: "alumni-ui",
    title: "Alumni UI",
    client: "Universitas Indonesia",
    year: "2024–2025",
    tagline: "Website for UI’s alumni directorate",
    summary:
      "A redesign of the Directorate of Alumni Relations website that showcases alumni profiles, tracer-study results and events. I designed it in Figma and built it in WordPress.",
    role: "UI/UX Designer & Developer",
    scope: ["Web design", "WordPress", "Data visualisation"],
    tags: ["Website", "WordPress", "Tracer study"],
    media: [
      { kind: "contain", images: [alumni[2]] },
      { kind: "contain", images: [alumni[3]] },
      { kind: "contain", images: [alumni[4]] },
    ],
    cover: { kind: "contain", images: [alumni[2]] },
    sections: [
      {
        id: "what-i-did",
        title: "What I did",
        body: [
          "Redesigned and implemented the full site, covering the Homepage, Alumni Stats, Tracer Study, Events and About Us, with a focus on the achievements of Universitas Indonesia’s alumni.",
          "Structured content and a clean, modern interface make alumni more visible to students, partners and the public.",
        ],
        images: [alumni[3], alumni[4]],
      },
      {
        id: "data",
        title: "Data and insights",
        body: ["Processed and analysed tracer-study questionnaire data and visualised the findings for stakeholders."],
        images: [alumni[5]],
      },
    ],
  },
  {
    slug: "gawe-in",
    title: "GAWE-IN",
    client: "Universitas Indonesia",
    year: "2023",
    tagline: "Freelance jobs, made easier to find",
    summary:
      "A mobile app that connects service providers with clients by improving discoverability, communication and freelance engagement. Designed in a product team using user-centred methods.",
    role: "Product Designer (team)",
    scope: ["Interviews", "Personas", "IA", "Prototype"],
    tags: ["Mobile app", "UCD", "Marketplace"],
    media: [
      { kind: "phones", images: [gawein(1, 263, 569), gawein(3, 263, 569), gawein(5, 263, 495)] },
      { kind: "phones", images: [gawein(2, 263, 518), gawein(6, 263, 569)] },
      { kind: "phones", images: [gawein(7, 263, 569), gawein(9, 263, 569)] },
    ],
    cover: { kind: "phones", images: [gawein(1, 263, 569), gawein(3, 263, 569), gawein(5, 263, 495)] },
    // TODO(Rafi): add the interview insights and personas.
    sections: [
      {
        id: "what-i-did",
        title: "What I did",
        body: [
          "Ran structured interviews, built personas and ran usability tests, then designed the information architecture, wireframes and interactive prototypes from both the provider’s and the seeker’s perspective.",
        ],
        images: [gawein(2, 263, 518), gawein(6, 263, 569), gawein(7, 263, 569), gawein(9, 263, 569)],
      },
      {
        id: "screens",
        title: "More screens",
        body: [],
        images: [gawein(4, 263, 569), gawein(8, 239, 296)],
      },
    ],
  },
  {
    slug: "wiradha",
    title: "Wiradha Information System",
    client: "Universitas Indonesia",
    year: "2024",
    tagline: "Admissions for student officers",
    summary:
      "WIS streamlines registration and administration for students applying to become Wiradha officers at the Directorate of Human Resources, through to the allocation of funds.",
    role: "Product Designer & Developer",
    stack: "Java Spring Boot",
    scope: ["Personas", "Wireframes", "Prototype"],
    tags: ["Web app", "Admin", "Multi-role"],
    media: [
      { kind: "contain", images: [wiradha[2]] },
      { kind: "contain", images: [wiradha[3]] },
      { kind: "contain", images: [wiradha[4]] },
    ],
    cover: { kind: "contain", images: [wiradha[2]] },
    sections: [
      {
        id: "what-i-did",
        title: "What I did",
        body: [
          "Created personas, wireframes and interactive prototypes for four perspectives: the DSDM admin, unit heads, applicants and active Wiradha. Presented the system in an exhibition video and a public demo.",
        ],
        images: [wiradha[3], wiradha[4], wiradha[5]],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Rough reading time from the words on the page (200 wpm, minimum 1). */
export function readingTime(p: Project) {
  const text = [p.summary, ...p.sections.flatMap((s) => [s.title, ...s.body])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

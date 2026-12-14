// Every project on the site. The home page and the case-study pages both read from here.
// Copy comes from Rafi's CV, portfolio PDF, the Framer case studies and the GitHub profile — don't invent facts or metrics.
// Case studies follow Overview → Problem → Research → Ideation → Design → Lessons (see `storyOrder`).

export type Img = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** Short name shown as a pill in the figure's bottom-left corner (case studies only). */
  label?: string;
};

/** How a frame on the home page shows its images. */
export type FrameKind =
  | "cover" // full-bleed slide image
  | "contain" // device mockup on a white background, shown whole (top-aligned, can run off the bottom)
  | "device" // device mockup on a transparent background, shown whole and centred
  | "poster" // finished artwork (poster, banner) shown whole as a card, with space around it
  | "phones"; // 2–3 phone screens side by side

export type Frame = { kind: FrameKind; images: Img[] };

/** Case-study chapters, always shown in this order. Chapters without content are skipped (and numbering closes up). */
export const storyOrder = ["overview", "problem", "research", "ideation", "design", "lessons"] as const;
export type StoryKey = (typeof storyOrder)[number];
export const storyTitles: Record<StoryKey, string> = {
  overview: "Overview",
  problem: "Problem",
  research: "Research",
  ideation: "Ideation",
  design: "Design",
  lessons: "Lessons",
};

export type Block = {
  /** Optional one-sentence statement shown large above the text. */
  lead?: string;
  body?: string[];
  /** Bold lead-in + sentence. Use for research insights, ideas, or lessons. */
  points?: { title: string; text: string }[];
  /** A "How might we …" challenge statement, shown as a pull quote. */
  question?: string;
  /** Landscape images stack (two become a pair); phone-shaped images line up as screens. */
  images?: Img[];
  /** A row of images (e.g. personas); each opens full size in a viewer. */
  gallery?: Img[];
  /** Text shown between the gallery and the images, when a chapter has both. */
  between?: string[];
  /** Text and points shown after the chapter's images (e.g. an evaluation that follows the screens). */
  after?: { body?: string[]; points?: { title: string; text: string }[] };
  /** An embedded YouTube video (privacy-enhanced mode), shown after the text. */
  video?: { youtube: string; title: string };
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
  /** Overview always opens with `summary`; add anything else per chapter. */
  story: Partial<Record<StoryKey, Block>>;
  /** Shown on the home page; every project is listed on /work/. */
  featured?: boolean;
};

const img = (src: string, w: number, h: number, alt: string): Img => ({ src, w, h, alt });

const gowes = [
  img("/img/work/gowes-1.webp", 960, 540, "GoWes title slide"),
  img("/img/work/gowes-2.webp", 960, 540, "GoWes presentation slide"),
  img("/img/work/gowes-3.webp", 960, 540, "GoWes presentation slide"),
];
const gowesScreen = (name: string, h: number, alt: string) => img(`/img/work/gowes-screen-${name}.webp`, 804, h, alt);
const gowesScreens = {
  map: gowesScreen("map", 1748, "GoWes home: a map of Salt Lake City with a search field asking where you want to go"),
  plan: gowesScreen("plan", 1748, "Plan your ride: origin Salt Lake City, UT and destination Copperton, UT"),
  route: gowesScreen("route", 1748, "Route recommendation: three routes with predicted NO₂ in ppb, distance and time, the cleanest one tagged, and the route on the map coloured by pollution"),
  time: gowesScreen("time", 1748, "Choosing a departure time with a wheel picker, with the NO₂ legend and the Salt Lake City limitation on the map"),
  info: gowesScreen("info", 1828, "Why this recommendation? A sheet explaining the route, the departure time, what affects exposure, and that levels are predictions"),
  alert: gowesScreen("alert", 1748, "An alert when GoWes can’t predict air quality for a route, with Try Again and Cancel"),
};
const feeloScreen = (name: string, alt: string, label: string): Img => ({
  ...img(`/img/work/feelo-screen-${name}.webp`, 1600, 1199, alt),
  label,
});
const feeloScreens = {
  home: feeloScreen("home", "Feelo home: stories (Playground unlocked, School and Home locked) and a row of emotions, two of them unlocked", "Home"),
  story: feeloScreen("story", "A story scene: Tilly the squirrel invites the child to play and gets her bubble wand ready", "Story"),
  emotion: feeloScreen("emotion", "Tilly beams among the bubbles; a card names the feeling, Bersemangat (excited), with a short definition and audio", "Naming the emotion"),
  stickers: feeloScreen("stickers", "Sticker collection with Bubble Pop! and Pom-pom-pa! collected and four still hidden", "Sticker collection"),
};
const feelo = [
  img("/img/work/feelo-1.webp", 1920, 1080, "Feelo title slide"),
  img("/img/work/feelo-2.webp", 1920, 1080, "Feelo presentation slide"),
  img("/img/work/feelo-3.webp", 1920, 1080, "Feelo presentation slide"),
  img("/img/work/feelo-4.webp", 1920, 1080, "Feelo’s AI motion detection on iPad: a child pops bubbles and pumps a ball with hand movements"),
];
const bixboxImg = (name: string, w: number, h: number, alt: string, label?: string): Img => ({
  ...img(`/img/work/bixbox-${name}.webp`, w, h, alt),
  ...(label ? { label } : {}),
});
const bixbox = {
  userflow: bixboxImg("userflow", 1707, 1250, "User flow on sticky notes: from opening the Financial page and answering the assessment questionnaire to the analyst’s approval and booking a video call"),
  wires: [
    bixboxImg("wire-credit", 1509, 1110, "Wireframe of the Bixbox Credit tab on the Financial page: benefits, terms checkboxes and the apply button"),
    bixboxImg("wire-confirm", 1512, 765, "Wireframe of the analyst confirming a booked time slot in the meeting scheduler"),
  ],
  screens: [
    bixboxImg("credit", 1509, 1109, "Bixbox Credit tab: the account isn’t registered yet, the benefits of credit insurance, terms checkboxes and the apply button", "Bixbox Credit"),
    bixboxImg("limit", 1509, 1109, "Credit limit in use: 75% used and 25% available, with each order’s amount, status and due date", "Credit limit"),
    bixboxImg("login", 1512, 982, "Bixbox Meeting Platform login with email, password and reCAPTCHA", "Meeting login"),
    bixboxImg("scheduler", 1512, 777, "The customer picks a date and a 30-minute slot for the verification call, with a booking summary", "Customer books a call"),
    bixboxImg("confirm", 1512, 776, "The analyst confirms the booked schedule, with options to reschedule or reject", "Analyst confirms"),
    bixboxImg("call", 1512, 953, "The verification video call: both cameras, a camera permission prompt, and the customer’s live location on a map", "Verification call"),
  ],
};
const alumniScreen = (name: string, alt: string) => img(`/img/work/alumni-${name}.webp`, 2016, 1309, alt);
const alumniLaptop = (name: string, alt: string) => img(`/img/work/alumni-${name}-laptop.webp`, 2016, 1241, alt);
const alumni = {
  laptop: {
    home: alumniLaptop("home", "Alumni UI homepage on a laptop: a welcome to Universitas Indonesia’s alumni website with a Fill in the survey button"),
    alumnigrafis: alumniLaptop("alumnigrafis", "Alumnigrafis on a laptop: a carousel of notable Universitas Indonesia alumni on yellow frames"),
    tracer: alumniLaptop("tracer", "Tracer Study page on a laptop: a call to fill in the survey and an introduction to the tracer study"),
  },
  home: alumniScreen("home", "Alumni UI homepage: hero over the Universitas Indonesia rectorate building, then an introduction to the directorate"),
  alumnigrafis: alumniScreen("alumnigrafis", "Alumnigrafis: notable alumni in a carousel, each with name, faculty and class year"),
  biography: alumniScreen("biography", "An alumni biography page: portrait card, occupations, full name and a short biography, with a Back button"),
  tracer: alumniScreen("tracer", "Tracer Study page: a call to fill in the survey, then what the tracer study is and why it matters"),
};
const gawein = (n: number, w: number, h: number) => img(`/img/gawein-${n}.jpg`, w, h, "GAWE-IN screen");
const wiradhaImg = (name: string, w: number, h: number, alt: string) => img(`/img/work/wiradha-${name}.webp`, w, h, alt);
const wiradhaTablet = (name: string, h: number, label: string, alt: string): Img => ({
  ...wiradhaImg(`${name}-tablet`, 1800, h, alt),
  label,
});
const wiradha = {
  screens: [
    // Order follows the Design layout: palette left, admin and unit head stacked right, then status and the Wiradha dashboard.
    wiradhaTablet("admin", 1207, "DSDM admin dashboard", "The DSDM admin dashboard on a tablet: Wiradha across all units, how many are present today, and attendance charts by directorate and by unit"),
    wiradhaTablet("unit", 1138, "Unit head dashboard", "A unit head’s home on a tablet: Wiradha in the unit, how many are present, announcements, and today’s check-in and check-out times per person"),
    wiradhaTablet("status", 1138, "Applicant status", "An applicant’s status page on a tablet: registered, interviewed and contract signed, then accepted as a Wiradha at a directorate"),
    wiradhaTablet("dashboard", 1257, "Wiradha dashboard", "A Wiradha’s home on a tablet: hours worked and honorarium this month, today’s check-in and check-out times, and announcements"),
  ],
  cover: wiradhaImg(
    "cover",
    2400,
    1200,
    "Wiradha Information System (WIS) poster: the login screen on a laptop, dashboards on tablets, and the main features: recruitment, payroll, attendance, reporting and dashboard",
  ),
  dashboard: wiradhaImg(
    "dashboard-laptop",
    1946,
    1165,
    "A Wiradha’s home on a laptop: hours worked and honorarium this month, today’s check-in and check-out times, and announcements",
  ),
  admin: wiradhaImg(
    "admin-laptop",
    1946,
    1165,
    "The DSDM admin dashboard on a laptop: Wiradha across all units, how many are present today, and attendance charts by directorate and by unit",
  ),
  palette: {
    ...wiradhaImg(
      "palette",
      1748,
      2047,
      "WIS colour palette: neutral greys as primary colours, navy and cream as accents with lighter and darker shades, plus supporting blues",
    ),
    label: "Color palette",
  },
  personas: [
    wiradhaImg("persona-wira", 800, 600, "Persona: Wira, 20, a final-year student who wants easy registration, transparent pay and attendance recorded in real time"),
    wiradhaImg("persona-ibnu", 800, 600, "Persona: Ibnu, 38, a unit head who wants to approve logs, monitor attendance and see monthly reports without manual work"),
    wiradhaImg("persona-rosita", 800, 600, "Persona: Rosita, 58, the DSDM admin who manages openings and every unit’s monthly report, still largely by hand"),
  ],
};

const bahariImg = (name: string, w: number, h: number, alt: string, label?: string): Img => ({
  ...img(`/img/work/bahari-${name}.webp`, w, h, alt),
  ...(label ? { label } : {}),
});
const bahari = {
  home: bahariImg("home", 1512, 986, "Bahari’s home page: a welcome banner with a search bar for lecturers, and the start of the competency map", "Home"),
  map: bahariImg("map", 1512, 1490, "The competency map: Indonesian provinces shaded by lecturer density, switches for density, degree and expertise, the top five provinces and the distribution by region", "Competency map"),
  stats: bahariImg("statistics", 1512, 1462, "Lecturer statistics: new lecturers over time, totals, education level, top research fields and the most active institutions", "Statistics"),
  setup: bahariImg("profile-setup", 1512, 982, "Profile set-up, step three of five: connecting a SINTA ID, with three illustrated instructions", "Profile set-up"),
  styleGuide: bahariImg("style-guide", 1366, 1933, "Bahari style guide: blue primary and secondary colours with text and stroke colours, the Inter type scale, and a 12-column layout grid", "Style guide"),
  personas: [
    bahariImg("persona-brian", 1536, 1024, "Persona: Brian Hutagalung, 23, a final-year Informatics student in Medan looking for a thesis supervisor and research collaborations"),
    bahariImg("persona-nova", 1536, 1024, "Persona: Nova Novianti, 40, a lecturer in Depok looking for research partners at other institutions"),
  ],
  affinity: bahariImg("affinity", 1350, 1809, "Affinity diagram of the features lecturers proposed, grouped into mapping, search, profiles, collaboration, integrations, analytics and more"),
  matrix: bahariImg("impact-effort", 2400, 1354, "Impact and effort matrix sorting the solution ideas into four quadrants"),
  ia: bahariImg("ia", 2048, 1508, "Information architecture for lecturers: a landing page with sign-in, then Home, Authors, Mapping, Statistic and Profile, where profile set-up connects PDDikti, SINTA and LinkedIn"),
  lofi: bahariImg("lofi", 1500, 1679, "Low-fidelity wireframe of the home page: a banner with a search bar, a short introduction, and a map of Indonesia with a legend"),
};

const rakidImg = (name: string, w: number, h: number, alt: string, label?: string): Img => ({
  ...img(`/img/work/rakid-${name}.webp`, w, h, alt),
  ...(label ? { label } : {}),
});
const rakid = {
  poster: rakidImg("poster", 2400, 1350, "rakid poster: the app icon, the background, how a class works (host, join, do the challenges, monitor) and iPads showing the canteen, a challenge board and the topic editor"),
  overview: rakidImg("overview", 1656, 932, "rakid on three iPads: the teacher watching students work as Ayu raises a hand, the class code with a QR code, and a student’s challenge board with a plate of food on one tray and rupiah notes on the other"),
  monitor: rakidImg("monitor", 1920, 1080, "Teacher’s live session: each student’s board as a tile with their status, and Ayu’s tile lifted with a raised hand. Pantau progres siswa, saat itu juga!"),
  appStore: rakidImg("app-store", 1462, 1142, "rakid on the App Store: Education, designed for iPad, age rating 9+, in Indonesian, with the first two screenshots", "App Store"),
  // Design system, from the Design System page (Color Styles, Typography, rakid UI components, rakid Asset Components).
  ds: {
    colour: rakidImg("ds-colour", 1026, 1100, "Design system foundations: flat illustration, Lemon Drop #FABF37 as primary and Violet Sirup #7A88FE as secondary with their shades, accent colours, greys, and Nunito as the typeface", "Colour"),
    type: rakidImg("ds-type", 1650, 1300, "Typography in Nunito following the Human Interface Guidelines type scale, from Large Title to Caption, in light and dark", "Typography"),
    buttons: rakidImg("ds-buttons", 678, 500, "Button styles in yellow, violet, white, tinted and red with pressed and disabled states, plus the Mainkan Level and Gabung Kelas buttons", "Buttons"),
    characters: rakidImg("ds-characters", 1288, 852, "Character set for Nina and Budi, two classmates in school uniform, each in five expressions", "Characters"),
    money: rakidImg("ds-money", 1561, 603, "Rupiah notes from 1,000 to 100,000, as simple flat notes and as detailed illustrated ones", "Rupiah notes"),
  },
  storeCanteen: rakidImg("store-canteen", 2000, 1500, "App Store screenshot: Belajar aljabar mulai dari sekitar kita! The canteen title screen on an iPad next to a student character"),
  storeExplore: rakidImg("store-explore", 2000, 1500, "App Store screenshot: Coba dan eksplorasi langsung! Picking mie ayam from the display case onto a tray, then paying with rupiah notes from the wallet"),
  posterPortrait: rakidImg("poster-portrait", 1080, 1920, "Portrait rakid poster: More concrete, Free to explore and In class, with screens of the canteen and the teacher’s session, and quotes from two students and a maths teacher"),
  ia: rakidImg("ia-teacher", 2000, 1742, "Information architecture for the teacher: from Home into the topic editor (slide list, slide details, abstraction level, story and counting toggles, try a slide), then the waiting room with the session code and QR, the live session and ending it", "Information architecture"),
  // Early phases, from the Figma Archive (Hi-Fi - 1st Iteration, Mid-Fi › Hi-Fi V2 Concept 2) and the second POC.
  early: [
    rakidImg("poc1-map", 1194, 871, "First POC, the level map: World 1, From Egg to Algebra, with ten levels, World 2 in a notebook still locked, stars and a feedback link", "POC 1 · Level map"),
    rakidImg("poc1-balance", 1194, 834, "First POC, a level: drag weights onto a balance until it levels out, then answer how many grams one apple weighs", "POC 1 · Balance"),
    rakidImg("lofi-live", 1194, 834, "Lo-fi teacher live session after Amplify Classroom: joined, average correct, students needing help, time running, and each student’s result per question", "Teacher live session, lo-fi"),
    rakidImg("concept-story", 1290, 914, "Concept 2, a story opening: Bu Sari has run out of eggs and asks the student to come along to the shop", "Concept 2 · Story"),
    rakidImg("concept-tray", 1290, 914, "Concept 2, the same problem on two trays on a table with an equals sign between them", "Metaphor · Tray"),
    rakidImg("concept-pulley", 1290, 914, "Concept 2, the same problem as two baskets hanging from a pulley", "Metaphor · Pulley"),
    rakidImg("concept-balloon", 1290, 914, "Concept 2, a balloon lifting 10 g off one side of a balance, to show subtraction", "Metaphor · Balloon"),
    rakidImg("poc2-home", 1366, 1024, "Second POC: rakid by rekad, learning algebra through everyday stories at the canteen, with Start Session for teachers, Join Live Session, Lesson and Kanvas", "POC 2 · Home"),
  ],
};

export const projects: Project[] = [
  {
    slug: "rakid",
    title: "rakid",
    client: "Apple Developer Academy",
    year: "2026",
    tagline: "Algebra, learned at the school canteen",
    summary:
      "rakid is an iPad app that turns algebra into an interactive canteen story. Students put food portions and rupiah notes on trays to explore equations hands-on, while their teacher runs the lesson live in class. Our team took it from idea to an App Store release and piloted it at Hello Motion High School with a maths teacher and five students.",
    role: "Product Designer",
    scope: ["Information architecture", "Design system", "Hi-fi design", "Launch materials"],
    tags: ["iPad", "Education", "App Store"],
    featured: true,
    media: [
      { kind: "cover", images: [rakid.poster] },
      { kind: "poster", images: [rakid.storeExplore] },
      { kind: "poster", images: [rakid.monitor] },
    ],
    cover: { kind: "cover", images: [rakid.poster] },
    // Sources: Rafi's case-study notes (Google Doc), the rekad App Figma file (Brainstorm & Benchmark, Information
    // Architecture, Archive › Hi-Fi - 1st Iteration and Mid-Fi), the two POCs (rakid.andrewaryo.com, rakidv2.rekad.id),
    // the rakid repo's specs (product.md from the PRD, roadmap, ADR 0002) and the posters.
    // The networking and the fastlane pipeline are credited to the team: the repo has them under another teammate.
    // TODO(Rafi): confirm your own part (design system, hi-fi, posters, App Store screenshots?), what the pilot showed beyond the quotes, and Lessons.
    story: {
      overview: {
        body: [
          "rakid was our final challenge at the Apple Developer Academy: a team of six (three product designers, two iOS developers and a product manager) from September to November 2026, released on the App Store for iPad.",
          "As a product designer I worked on the teacher and student flows, the design system and the hi-fi screens in Figma, and the launch materials: the App Store screenshots and the landscape and portrait posters.",
        ],
        images: [rakid.overview],
        video: { youtube: "FTVgi8Nk1mI", title: "rakid: Belajar Matematika Seru dari Cerita Kantin!" },
      },
      problem: {
        lead: "Grade 7 is where arithmetic turns into algebra, and many students learn the steps without knowing why they work.",
        body: [
          "Students memorise how to solve an equation without understanding equality, what a variable stands for, or why an operation has to be done to both sides. Teachers who follow PMRI, Indonesia’s realistic mathematics education, want contextual, hands-on activities, but finding a context, drawing the visuals and putting the material together across several tools takes more time than they have.",
        ],
        points: [
          { title: "Disconnected", text: "Mathematics feels far from students’ everyday lives." },
          { title: "No room to try", text: "Students need more chances to explore and experiment before they meet the notation." },
          { title: "Costly to prepare", text: "Engaging activities take teachers time and effort they rarely have." },
        ],
      },
      research: {
        body: [
          "The team’s product requirements draw on interviews with teachers and students, classroom observations, desk research on PMRI, and a look at what classes already use: GeoGebra, Amplify Classroom, Wordwall and printed worksheets. Two personas came out of it.",
        ],
        points: [
          { title: "Rauf, a Grade 7 student,", text: "is comfortable with games and touch screens but finds symbolic algebra disconnected from anything familiar, and wants to try things and see how they work." },
          { title: "Bu Indah, a maths teacher,", text: "already uses Kahoot, Quizizz, GeoGebra and ChatGPT, is short on preparation time, and wants ready-to-use activities that fit the lesson and need no setup." },
        ],
        after: {
          body: [
            "For the look and feel we built moodboards for colour, logo, type, tone of voice and a mascot, and looked at the warm, hand-drawn worlds of games like Tahu Bulat and Overcooked.",
          ],
        },
      },
      ideation: {
        body: [
          "We tested ideas as working prototypes. The first POC put algebra on a balance: students dragged weights until both sides levelled out, then worked out what one apple weighs, moving through worlds of levels on a map. It asked for consent and logged what students dragged and answered, so playtests gave us real data. On the teacher’s side, lo-fi screens covered a question bank, classes and sessions, and a live dashboard modelled on Amplify Classroom.",
          "The next concept added a story and tried the same problem beyond the balance: on two trays, as baskets on a pulley, and with a balloon that takes weight away. The trays carried over: food and money on two trays became the heart of rakid. The second POC moved everything into the canteen, with a live session for the teacher, joining for students, solo lessons and a free canvas.",
        ],
        images: rakid.early,
        after: {
          body: [
            "Each POC went back out for feedback. We ran concept tests with teachers at Hello Motion High School and SMPN 11 Kota Tangerang Selatan, interviewed IGRIME about the pedagogy, and reviewed the design with our mentors at the Apple Developer Academy. Those rounds shaped the version of rakid that shipped.",
            "For the first release we kept what a class could use straight away: premade canteen lessons and the live session. Teacher authoring, AI generation and worksheet scanning moved to the roadmap. The move from concrete to abstract stayed: a challenge can be shown as pictures, as numbers, or with a variable.",
          ],
        },
      },
      design: {
        body: [
          "A lesson starts as a story. Ibu Kantin, who runs the canteen, takes the student’s order: pick one dish from the display case, take three portions, and pay with rupiah notes from the wallet, with coupons and change along the way. The same transaction then becomes a challenge board, where the food on one tray has to equal the money on the other.",
          "Every student gets different but checked numbers, so the class can’t copy one answer. A student who is stuck raises a hand from the board, and a reflection at the end names the algebra behind what they just did.",
          "The teacher picks topics in an editor, starts a session and shows a QR code and a six-digit code. Students appear as they join; during the lesson each tile shows whether a student is waiting, reading the story or working, and a raised hand comes up at the top of the screen.",
          "There is no server and no account: the teacher’s iPad hosts the class over Bonjour on the local network, with peer-to-peer Wi-Fi, so a lesson runs without internet. The flows cover what that brings: camera access denied, an invalid code, no session found on the network, a name already taken, a full class, and a lost connection to the teacher.",
        ],
        // Order on the page: the text above, the gallery (lesson flow and live session as the App Store shows them),
        // `between` (design system), the grid, then `after` (release and pilot).
        gallery: [rakid.storeCanteen, rakid.storeExplore, rakid.monitor, rakid.posterPortrait],
        between: [
          "Under all of this sits the design system I built in Figma on top of Apple’s iPadOS kit. Illustrations are flat; Lemon Drop (#FABF37) is the primary colour and Violet Sirup (#7A88FE) the secondary, with seven accent colours for food, money and status. Nunito runs through the whole Human Interface Guidelines type scale, in light and dark. The components cover buttons, the cast (Ibu Kantin, and the classmates Nina and Budi in several expressions), food, rupiah notes, coupons and the wallet, and the session pieces: student tiles, the raise-hand banner and the reflection dialog. The information architecture maps both roles; the teacher’s runs from Home through the topic editor to the waiting room and the live session.",
        ],
        // Colour is squarish, so it leads the two-column grid on the left, spanning two rows.
        images: [rakid.ds.colour, rakid.ds.type, rakid.ds.buttons, rakid.ds.characters, rakid.ds.money, rakid.ia, rakid.appStore],
        after: {
          body: [
            "rakid is on the App Store for iPad, in Indonesian. For the release the team set up a fastlane pipeline that signs and ships builds to TestFlight and the App Store in under five minutes, replacing a 15-minute manual process. We then piloted it at Hello Motion High School with a maths teacher and five students. In their words:",
          ],
          points: [
            { title: "Noya, student:", text: "“The first time I played, I was shocked. I’d never seen a maths quiz app this visual.”" },
            { title: "Kristina, student:", text: "“Good, and really easy to use, especially for kids like me who struggle with maths and algebra.”" },
            { title: "Pak Deni, maths teacher:", text: "“Cool, because students finally have a way to explore.”" },
          ],
        },
      },
    },
  },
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
    featured: true,
    media: [
      { kind: "cover", images: [gowes[0]] },
      { kind: "phones", images: [gowesScreens.map, gowesScreens.plan, gowesScreens.route] },
      { kind: "phones", images: [gowesScreens.time, gowesScreens.alert] },
    ],
    cover: { kind: "cover", images: [gowes[0]] },
    // Source: the GoWes Figma file (Benchmark, Lo-Fi and the "Final Version" section of Hi-Fi).
    // TODO(Rafi): who you talked to and what you learned, test results, and lessons.
    story: {
      overview: {
        body: [
          "The goal was to develop an AI-powered cycling experience that helps cyclists make healthier riding decisions by estimating pollution exposure and identifying cleaner routes. GoWes combines route, duration, and departure time with spatiotemporal air-quality data to turn complex pollution information into clear and actionable insights.",
        ],
        images: [gowes[2]],
      },
      problem: {
        body: [
          "Cyclists often choose routes based on distance, familiarity, or travel time without considering how air pollution may affect their health. However, pollution exposure is difficult to understand because it varies across locations, routes, and departure times, while existing cycling and navigation apps rarely consider these factors together.",
        ],
        images: [gowes[1]],
      },
      research: {
        body: [
          "We benchmarked Apple Maps and Google Maps in light and dark mode: searching, saved places, place sheets and route options. GoWes builds on the same patterns iPhone users already know, with a search field over the map, a sheet for planning, and cards for each route.",
        ],
      },
      ideation: {
        body: [
          "Early proof-of-concept screens and several layout explorations were narrowed down to one flow. The final version annotates that flow by what the cyclist does, sees and decides:",
        ],
        points: [
          { title: "Acts:", text: "enters an origin and a destination." },
          { title: "Sees:", text: "three alternative routes with their forecast NO₂." },
          { title: "Decides:", text: "which route to ride, knowing how much each one exposes them." },
          { title: "Limitation:", text: "predictions are available for Salt Lake City only." },
        ],
        images: [gowesScreens.map, gowesScreens.plan, gowesScreens.route],
      },
      design: {
        body: [
          "Each route card shows the predicted NO₂ in parts per billion, the distance and the time, and the cleanest route is tagged. On the map, the line is coloured by pollution level along the way.",
          "Changing the departure time updates the forecast. A sheet explains why a route and a time are recommended, what affects exposure, and that the levels are predictions, not measurements. Alerts cover a failed or slow prediction and missing data, so the route stays usable even without the forecast.",
          "The prototype was developed and tested for Salt Lake City, Utah, USA, where the required environmental data was available, with the approach designed to be scalable to other cities as more data becomes accessible.",
        ],
        images: [gowesScreens.time, gowesScreens.info, gowesScreens.alert],
      },
    },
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
    featured: true,
    media: [
      { kind: "cover", images: [feelo[0]] },
      { kind: "poster", images: [feeloScreens.emotion] },
      { kind: "poster", images: [feeloScreens.stickers] },
    ],
    cover: { kind: "cover", images: [feelo[0]] },
    // Source: the Feelo Figma file (Benchmark and "User Flow after UT" in Hi-fi).
    // Screens from the movement activity show a real person on camera, so they stay out; the existing motion-detection slide covers it.
    // TODO(Rafi): research with parents, the usability-testing setup and findings, and lessons.
    story: {
      overview: {
        body: [
          "The goal was to bridge the emotional communication gap between parents and children by making emotional education highly relatable. We aimed to build a digital solution that translates abstract emotional concepts into engaging, context-driven stories and physical activities that children can naturally understand.",
        ],
        images: [feelo[2]],
      },
      problem: {
        body: [
          "Parents frequently struggle to comprehend their young children’s feelings, often resulting in the mislabelling of emotions. Because children aged 3–6 have a limited emotional vocabulary, this communication disconnect leads to emotional dysregulation and the loss of crucial moments for early EQ development.",
        ],
        images: [feelo[1]],
      },
      research: {
        body: [
          "For the look and feel we studied children’s learning apps such as Keiki World and Lingokids: friendly characters, bold colour, and short tasks a child can finish on their own.",
        ],
      },
      design: {
        body: [
          "We developed Feelo, an interactive emotion-learning app powered by AI motion detection. By transforming stories into movement-based scenarios, Feelo enables children to recognise emotions through physical play.",
          "Every story follows the same loop. Tilly the squirrel sets up a situation, Feelo names the feeling with a short definition and audio, and the child acts it out in front of the camera, popping bubbles or pumping up a flat ball. A parent reviews the moment together with the child, and the adventure ends with a new sticker for the collection.",
          "Designed for short family routines, the app equips parents with a practical tool to decode their child’s feelings, which was validated through positive hands-on usability testing. The flow shown here is the version revised after that testing.",
        ],
        images: [feelo[3], feeloScreens.home, feeloScreens.story, feeloScreens.emotion, feeloScreens.stickers],
      },
    },
  },
  {
    slug: "bahari",
    title: "Bahari",
    client: "Universitas Indonesia · Thesis",
    year: "2025",
    tagline: "Mapping lecturer competencies across Indonesia",
    summary:
      "Bahari is a web platform that maps the competencies of Informatics and Computer Science lecturers across Indonesia, so students, researchers and institutions can find lecturers by expertise, academic background and publications. It was my undergraduate thesis, designed with a user-centred design process.",
    role: "Product Designer & Researcher",
    stack: "Next.js, Tailwind, Spring Boot, FastAPI",
    scope: ["User research", "Affinity mapping", "Design system", "Usability testing"],
    tags: ["Web app", "Data visualisation", "Thesis"],
    featured: true,
    media: [
      { kind: "poster", images: [bahari.home] },
      { kind: "poster", images: [bahari.map] },
      { kind: "poster", images: [bahari.stats] },
    ],
    cover: { kind: "poster", images: [bahari.home] },
    // Source: Rafi's thesis summary, the Bahari Figma file and the thesis defence deck (Presentasi Sidang, June 2025).
    // Screens with real lecturers' names, photos and emails, and the respondent poster with contact handles, are not shown.
    // TODO(Rafi): proofread Lessons; they are drawn from the defence deck's findings, not written by you.
    story: {
      overview: {
        body: [
          "Information about lecturers sits in many places (PDDikti, SINTA, LinkedIn, university websites) and is rarely complete or current. Bahari brings public data from PDDikti, SINTA and LinkedIn together through web scraping, then shows it as an interactive map, statistics and searchable profiles.",
          "A team of three, from February to July 2025. I owned the design side: the personas, information architecture, style guide, low- and high-fidelity prototypes, running the usability tests and the revised prototype that followed. My teammates built the Next.js front end and the Spring Boot and FastAPI back end.",
        ],
        video: { youtube: "2O5GSiQjcdk", title: "Bahari App Demo Video" },
      },
      problem: {
        lead: "How many Informatics lecturers with cybersecurity expertise work in South Sulawesi right now? No system could answer that.",
        body: [
          "Indonesia had 312,890 lecturers with a national lecturer number in 2020 (Ditjen Dikti), and the number grows every year. Yet there was no real-time, user-centred way to see who they are, what they know and where they work. Existing services such as SINTA, RAMA and Garuda index publications or institutions, not lecturers’ competencies by region, and an earlier competency system we studied showed its data only as tables.",
        ],
        points: [
          { title: "Scattered", text: "Competency information lives on many platforms that aren’t connected to each other." },
          { title: "Out of date", text: "Syncing with Scopus or Google Scholar is slow, and profiles are often incomplete or inaccurate." },
          { title: "Hard to filter", text: "Searches are too general for informatics fields, and narrowing down large results takes real effort." },
          { title: "Hard to read", text: "Existing visualisations are either too thin to be useful or too complex to interpret quickly." },
        ],
        question: "How might we design a platform that is informative, easy to use, and integrated with up-to-date data?",
      },
      research: {
        body: [
          "We ran a survey from 12 March to 12 April 2025, answered by 59 lecturers and 102 students, then semi-structured interviews over Zoom with 5 lecturers and 8 students until 13 May. A thematic analysis of both, and affinity diagrams of the open answers (eight for lecturers, four for students), gave us three groups of pain points: finding a relevant partner, limited access to lecturer data across institutions, and too many disconnected platforms that make it hard to reach out.",
        ],
        points: [
          { title: "Lecturers", text: "look for partners in the same field, for research, community service, grants and institutional targets." },
          { title: "Students", text: "look for a thesis supervisor whose expertise fits their topic, and use lecturer profiles to plan their classes." },
          { title: "Today", text: "both rely on university websites, SINTA, Google Scholar, ResearchGate, LinkedIn and word of mouth." },
          { title: "Infographics", text: "were preferred because they are quicker to read, calmer on the eyes, and show expertise across regions." },
        ],
        gallery: bahari.personas,
        images: [bahari.affinity],
      },
      ideation: {
        body: [
          "From the personas we wrote 14 How Might We questions, eight for lecturers and six for students, and generated 34 solution ideas. An impact and effort matrix, with impact judged by the research goals and users’ needs and effort by technical complexity, narrowed them to 11 ideas to build.",
          "Those became five features: sign-in and personalisation, managing a lecturer’s profile, searching for lecturers, the competency map, and a statistics dashboard. Use case diagrams and an information architecture for each role came next, then low-fidelity wireframes.",
        ],
        images: [bahari.matrix, bahari.ia, bahari.lofi],
      },
      design: {
        body: [
          "A design system in Figma (colour, the Inter type scale, a layout grid, icons and components) kept every screen consistent.",
          "Lecturers set up their profile in five steps, connecting PDDikti, SINTA and LinkedIn so their data fills in automatically. Anyone can search lecturers, explore the map by density, degree or expertise, and read the statistics.",
        ],
        images: [bahari.styleGuide, bahari.home, bahari.map, bahari.stats, bahari.setup],
        after: {
          body: [
            "From 26 to 29 May 2025 I ran usability tests in Maze with 3 lecturers and 8 students, seven tasks each, followed by a short contextual interview. Every task was completed on the expected path, but the scores showed where people struggled: lecturers’ tasks scored 53 to 92, students’ 77 to 100, and the lowest was a lecturer exploring the map. Maze heatmaps and the interviews pointed to five fixes before development started:",
          ],
          points: [
            { title: "Search button", text: "next to the search bar. People typed a name and waited, not knowing they had to press Enter." },
            { title: "Map hover", text: "that shows the province’s name and lecturer count. Some testers didn’t know the map was interactive, or couldn’t tell provinces apart." },
            { title: "Sort and filter", text: "made more visible, with sorting by institution, education and SINTA score." },
            { title: "Set-up steps", text: "given more contrast, since the step numbers blended into the LinkedIn background." },
          ],
        },
      },
      lessons: {
        lead: "The built app passed every acceptance test. The harder lessons came from watching people use it.",
        points: [
          { title: "Small tests, big catches", text: "Eleven testers were enough to find a missing search button and a map nobody knew they could hover. Neither showed up in our own reviews." },
          { title: "Interactivity has to be visible", text: "A map that responds to hover is only useful if it looks like it will. Affordances and hover states belong in the first prototype, not the last." },
          { title: "Design for the data’s cost", text: "Under a load test of 1,000 users, profile and search answered in under a second, but the map and statistics, which aggregate the most data, slowed to around 25 seconds. Those screens need loading states and precomputed data from the start." },
          { title: "Measure the whole product", text: "Lighthouse averaged 87.6 for performance and 90.6 for accessibility across the main pages, while SEO lagged at 82. Next would be meta tags, network views of collaborations and alerts for collaboration opportunities." },
        ],
      },
    },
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
    scope: ["User flow", "Wireframes", "Hi-fi prototype", "Handover"],
    tags: ["B2B", "Web & mobile", "Figma"],
    featured: true,
    media: [
      { kind: "poster", images: [bixbox.screens[0]] },
      { kind: "poster", images: [bixbox.screens[3]] },
      { kind: "poster", images: [bixbox.screens[5]] },
    ],
    cover: { kind: "poster", images: [bixbox.screens[0]] },
    // Source: the Bixbox Figma file (Brainstorm, Wireframe and Prototype pages) and Rafi's task board.
    // Internal slides (business flow, customer journey) and admin screens with account data are described, never shown.
    // TODO(Rafi): what the A/B tests showed, outcomes after launch, and lessons.
    story: {
      overview: {
        body: [
          "This case study follows one of them, Bixbox Credit: a business customer applies for a credit limit and payment terms (TOP) online, then verifies the company in a video call with a credit analyst before the limit goes live.",
        ],
      },
      problem: {
        lead: "Credit terms went through sales support, phone calls and a long chain of approvals.",
        points: [
          { title: "Customers", text: "couldn’t apply themselves: sales support submitted every request on their behalf." },
          { title: "Analysts", text: "reviewed each request over a phone call before proposing a limit." },
          { title: "Approvals", text: "passed six approvers in turn. The online flow needs three, and keeps the CCD lead’s step as an automatic approval." },
          { title: "Limits", text: "were maintained in SAP, then synced to Bixbox by the Bixbox team before the customer could use them." },
        ],
        question: "How might we let a business customer apply for credit terms on their own, while the credit team can still verify who they are?",
      },
      research: {
        body: [
          "The brainstorm starts from the business team’s customer journey and process notes, which map who does what across the customer, the app team and the Bixbox team, from signing in to an active limit.",
          "From there I wrote the user flow step by step, alongside activity diagrams for activating a limit and for the video call. In the flow, the analyst approves the company assessment before the customer can book a call.",
        ],
        images: [bixbox.userflow],
      },
      ideation: {
        body: [
          "The wireframes cover both points of view: the customer applying, answering the assessment and booking a call, and the analyst receiving the request, confirming a slot and running the meeting. They also covered the alternate flows for rescheduling and for a rejected meeting, plus an admin area for managing Super Admin, Analyst and Customer accounts.",
        ],
        images: bixbox.wires,
      },
      design: {
        body: [
          "The hi-fi prototype follows the same flows on desktop. My part covered the analyst’s side (login with reCAPTCHA, accepting and confirming a booked schedule, and the video call page). I also redesigned the video call session, made the login responsive on desktop and mobile, and adapted the schedule confirmation for desktop.",
          "The call asks for camera access and shares the customer’s live location. Once the limit is active, the Financial page shows how much of it is used and when each order is due.",
          "I also led documentation and handover, including user manuals and UI artefacts for QA and developers.",
        ],
        images: bixbox.screens,
      },
    },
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
      { kind: "contain", images: [alumni.laptop.home] },
      { kind: "device", images: [alumni.laptop.alumnigrafis] },
      { kind: "device", images: [alumni.laptop.tracer] },
    ],
    cover: { kind: "contain", images: [alumni.laptop.home] },
    // TODO(Rafi): the problem with the old site, ideation and lessons.
    story: {
      overview: {
        body: ["Structured content and a clean, modern interface make alumni more visible to students, partners and the public."],
      },
      research: {
        body: ["Processed and analysed tracer-study questionnaire data and visualised the findings for stakeholders."],
      },
      design: {
        body: [
          "Redesigned and implemented the full site, covering the Homepage, Alumni Stats, Tracer Study, Events and About Us, with a focus on the achievements of Universitas Indonesia’s alumni.",
        ],
        images: [alumni.home, alumni.alumnigrafis, alumni.biography, alumni.tracer],
      },
    },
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
    // TODO(Rafi): the problem, interview insights and personas (as `points`), and lessons.
    story: {
      research: {
        body: ["Ran structured interviews, built personas and ran usability tests."],
      },
      ideation: {
        body: ["Designed the information architecture and wireframes from both the provider’s and the seeker’s perspective."],
      },
      design: {
        body: ["Built interactive prototypes for both sides of the marketplace: people offering services and people looking for them."],
        images: [gawein(2, 263, 518), gawein(6, 263, 569), gawein(7, 263, 569), gawein(9, 263, 569), gawein(4, 263, 569)],
      },
    },
  },
  {
    slug: "wiradha",
    title: "Wiradha Information System",
    client: "Universitas Indonesia",
    year: "2024",
    tagline: "Admissions for student officers",
    summary:
      "WIS brings the whole Wiradha journey into one web app for the Directorate of Human Resources (DSDM) at Universitas Indonesia: applying for an opening, daily check-ins and work logs, and the monthly hours report that pays the honorarium.",
    role: "Product Designer & Developer",
    stack: "Spring Boot, PostgreSQL, Docker",
    scope: ["Personas", "Business flows", "Design system", "Hi-fi design"],
    tags: ["Web app", "Admin", "Multi-role"],
    featured: true,
    media: [
      { kind: "poster", images: [wiradha.cover] },
      { kind: "device", images: [wiradha.dashboard] },
      { kind: "device", images: [wiradha.admin] },
    ],
    cover: { kind: "cover", images: [wiradha.cover] },
    // Source: the team's Project Documentation (B03 · Arkadia, v1.1, May 2024).
    // TODO(Rafi): lessons, and Rafi's own part in the team.
    story: {
      overview: {
        body: [
          "Wiradha are UI students who work part-time in units across the rectorate, on fixed-term contracts and paid by the hour. WIS serves four roles: applicants, Wiradha, unit heads and DSDM admins.",
          "Built by team B03 · Arkadia in the Propensi course, over three sprints from February to May 2024.",
        ],
        video: { youtube: "gmsmrgJJeHs", title: "2024 - B03 - Wiradha Information System (WIS)" },
      },
      problem: {
        lead: "Registration, attendance and pay reports all ran on manual steps.",
        points: [
          { title: "Applicants", text: "re-entered their details for every opening, even after applying before." },
          { title: "DSDM admins", text: "had no track record of an applicant’s earlier applications or past work as a Wiradha." },
          { title: "Unit heads", text: "collected each Wiradha’s work log by hand to check hours and approve the monthly report." },
          { title: "Wiradha", text: "got announcements through social media and email, scattered across channels and easy to miss." },
        ],
        question: "How might we make Wiradha admission integrated and structured, from registration all the way to paying the honorarium?",
      },
      research: {
        body: [
          "We interviewed staff at DSDM and sent them a Google Form questionnaire, with respondents from every role in the system requirements. From that we wrote one persona per role.",
        ],
        points: [
          { title: "Wira, Wiradha:", text: "wants simpler registration, transparent pay, and attendance recorded in real time so no one can cheat it." },
          { title: "Ibnu, unit head:", text: "wants to approve or reject logs, watch attendance, and read monthly reports without chasing paperwork." },
          { title: "Rosita, DSDM admin:", text: "manages openings and every unit’s monthly report in a process that is manual, unstructured and hard to measure." },
        ],
        gallery: wiradha.personas,
      },
      ideation: {
        body: [
          "We mapped six as-is business flows (registration, selection, opening a vacancy, daily reporting, attendance revisions and the monthly and annual report) and redesigned each one as a to-be flow inside the system. Sitemaps for each role followed.",
          "The goals became 14 features, released over three sprints:",
        ],
        points: [
          { title: "Sprint 1 (Feb–Mar):", text: "applicant profiles, registration, acceptance by unit heads, and unit-head accounts." },
          { title: "Sprint 2 (Mar–Apr):", text: "check-in limited to the campus network, check-out with a daily log, time revisions, approval of hours, total hours, and monthly and annual reports." },
          { title: "Sprint 3 (Apr–May):", text: "announcements, and dashboards for unit heads, DSDM staff and Wiradha." },
        ],
      },
      design: {
        body: [
          "We built a design system in Figma on atomic design: buttons, text fields, forms, tables, modals and notifications, so every screen stayed consistent. The palette pairs navy and cream, chosen around the client’s preferred colours, with Figtree, Lexend and Roboto for headings, body and subtitles.",
          "Every role lands on a dashboard that summarises what matters to them and links straight into the related feature.",
        ],
        images: [wiradha.palette, ...wiradha.screens],
      },
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
/** The projects with a section on the home page, in order (section ids are work-1, work-2, …). */
export const featuredProjects = projects.filter((p) => p.featured);

/** Rough reading time from the words on the page (200 wpm, minimum 1). */
export function readingTime(p: Project) {
  const text = [
    p.summary,
    ...Object.values(p.story).flatMap((b) => [b.lead ?? "", b.question ?? "", ...(b.body ?? []), ...(b.between ?? []), ...(b.points ?? []).flatMap((x) => [x.title, x.text])]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

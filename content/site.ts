// Site-wide facts. Keep these in sync with CLAUDE.md › Content facts.

export const contact = {
  email: "rafirf109@gmail.com",
  phone: "+62 812-8537-4194",
  phoneHref: "tel:+6281285374194",
  linkedin: "https://www.linkedin.com/in/rafirasendryafavian/",
  instagram: "https://www.instagram.com/rafi.favian/",
  github: "https://github.com/Papiann",
  resume: "https://drive.google.com/file/d/1IVFD2FvqgqlDSTTVQGOuyEpYtfzoa3QN/view?usp=sharing",
};

/** Home-page sections, in order. `group` decides which nav tab lights up. */
export const navTabs = [
  { id: "home", label: "Home", key: "h" },
  { id: "work-1", label: "Work", key: "w" },
  { id: "play", label: "Play", key: "p" },
  { id: "about", label: "About", key: "a" },
] as const;

export type TabGroup = "home" | "work" | "play" | "about";
export const groupOf = (sectionId: string): TabGroup =>
  sectionId.startsWith("work") ? "work" : (sectionId as TabGroup);

/**
 * Hero mosaic tile. 6-column grid of square cells: `wide` tiles take two cells.
 * The default order fills two rows exactly (wide·sq·sq·wide / sq·sq·wide·sq·sq); visitors can drag to reorder.
 * look: "cover" = full-bleed artwork, "screen" = landscape UI on a white card, "phone" = portrait screen,
 * "device" = transparent device mockup, shown whole and centred.
 */
export type Tile = { id: string; wide?: boolean; src: string; label: string; href: string; look: "cover" | "screen" | "phone" | "device" };

export const heroTiles: Tile[] = [
  { id: "gowes", wide: true, src: "/img/work/gowes-4.webp", label: "GoWes", href: "/gowes/", look: "cover" },
  { id: "gawein", src: "/img/gawein-1.jpg", label: "GAWE-IN", href: "/gawe-in/", look: "phone" },
  { id: "bixbox", src: "/img/bixbox-5.jpg", label: "Bixbox", href: "/bixbox/", look: "phone" },
  { id: "feelo", wide: true, src: "/img/work/feelo-4.webp", label: "Feelo", href: "/feelo/", look: "cover" },
  { id: "calorify", src: "/img/calorify-poster.jpg", label: "Calorify", href: "/#play", look: "phone" },
  { id: "fuki", src: "/img/fuki-1.jpg", label: "FUKI", href: "/#play", look: "phone" },
  { id: "alumni", wide: true, src: "/img/work/alumni-home-laptop.webp", label: "Alumni UI", href: "/alumni-ui/", look: "device" },
  { id: "wiradha", src: "/img/work/wiradha-cover.webp", label: "Wiradha", href: "/wiradha/", look: "cover" },
  { id: "photo", src: "/img/photo-night-1.jpg", label: "Photography", href: "/#play", look: "cover" },
];

export type PlayItem = { src: string; w: number; h: number; title: string; caption: string };
const play = (src: string, w: number, h: number, title: string, caption: string): PlayItem => ({ src, w, h, title, caption });

export const playItems: PlayItem[] = [
  play("/img/calorify-poster.jpg", 842, 1191, "Calorify", "A4 poster"),
  play("/img/calorify-5w1h.jpg", 1600, 900, "Calorify", "Landscape banner"),
  play("/img/calorify-launch.jpg", 675, 1800, "Calorify", "X-banner poster"),
  play("/img/fuki-1.jpg", 429, 931, "FUKI Fasilkom UI", "Instagram feed"),
  play("/img/fuki-3.jpg", 432, 540, "FUKI Fasilkom UI", "Event poster"),
  play("/img/fuki-6.jpg", 432, 540, "FUKI Fasilkom UI", "Recruitment post"),
  play("/img/fuki-9.jpg", 432, 540, "FUKI Fasilkom UI", "Ramadan post"),
  play("/img/photo-day-1.jpg", 681, 1210, "Photography", "Day"),
  play("/img/photo-day-3.jpg", 546, 970, "Photography", "Day"),
  play("/img/photo-day-4.jpg", 646, 1121, "Photography", "Day"),
  play("/img/photo-night-1.jpg", 681, 1210, "Photography", "Night"),
  play("/img/photo-night-2.jpg", 681, 1210, "Photography", "Night"),
  play("/img/photo-night-4.jpg", 696, 1248, "Photography", "Night"),
];

export const experience = [
  { org: "Apple Developer Academy @ BINUS", role: "Product Designer", when: "Mar – Dec 2026" },
  { org: "kumparan", role: "Product Designer Intern", when: "Jun 2025 – Feb 2026" },
  { org: "Universitas Indonesia, CDA", role: "Data Tracer Study Intern", when: "May 2024 – Mar 2025" },
  { org: "APP Group Sinarmas", role: "UI/UX Designer Intern", when: "Sep – Dec 2024" },
  { org: "SOKO Financial", role: "UI/UX Designer Intern", when: "Apr – Jul 2024" },
  { org: "Calorify.id", role: "Creative Media Designer", when: "Jul 2023 – Jan 2024" },
];

export const education = [
  { org: "Universitas Indonesia", role: "B.Sc. Information Systems, Faculty of Computer Science", when: "2021 – 2025" },
  { org: "Thesis", role: "Competency map of Indonesian CS lecturers, designed with UCD", when: "2025" },
  { org: "NUS Enterprise", role: "Winter Programme in Entrepreneurship", when: "2025" },
];

export const testimonials = [
  { quote: "Rafi has this rare ability to hold the big picture and the smallest detail at the same time.", name: "Haikal Izzanour", org: "Apple Developer Academy" },
  { quote: "He doesn’t just design – he asks the right questions until the work means something.", name: "Brian Chang", org: "Apple Developer Academy" },
  { quote: "His taste is impeccable, his feedback is generous, and his commitment to the work never wavers.", name: "Syukra Wahyu", org: "Apple Developer Academy" },
];

/** Projects without a case study yet (from Rafi's GitHub profile README). Text only. */
export const otherProjects = [
  { name: "iBrag", what: "A running app with AI-powered auto-edit and auto-post, turning run stats, photos and activity data into aesthetic Instagram Stories.", role: "Product Designer & Developer", stack: "SwiftUI" },
  { name: "KitaADEM", what: "Web platform for a Ministry of Education (via Puslapdik) assistance programme, helping SMP/MTs graduates from OAP, Special Regions and Repatriation backgrounds continue to SMA/SMK.", role: "Product Designer / UI-UX", stack: "TypeScript" },
  { name: "Bahari", what: "Web platform visualising the professional competencies of Informatics and Computer Science lecturers across Indonesia, helping students and institutions explore expertise and publications.", role: "Product Designer & Developer", stack: "Java Spring Boot, Tailwind" },
];

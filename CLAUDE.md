# CLAUDE.md — Rafi Favian Portfolio

Context for Claude Code. The owner is Rafi Rasendrya Favian (GitHub: Papiann), a product designer in Jakarta. **Reply to Rafi in Bahasa Indonesia**; keep code, comments and site copy in English.

## What this repo is

A personal portfolio website built with **Next.js (App Router) + TypeScript**, exported as static HTML (`output: "export"`). Live at **https://rafifavian.com** (Vercel, deploys from `main`). The GitHub Pages workflow still publishes https://papiann.github.io as a mirror. Animation uses **Motion** (`motion/react`), smooth scrolling uses **Lenis** (`lenis/react`). No CSS framework: one hand-written stylesheet.

- **Structure** is inspired by https://charleshonig.design: full-screen sections, one project per screen (sticky info on the left, media mosaic on the right), a draggable hero mosaic, a Play carousel, an About section, and **a separate page per case study** (like charleshonig.design/contracts).
- **Visual language** follows the Apple Human Interface Guidelines and Liquid Glass. The HIG reference pages used are in https://github.com/dickwu/apple-design-skill (`references/hig/`).
- **History:** first a 1:1 rebuild of the Framer site https://papiann.framer.website, then a plain-HTML "glass edition" (case studies in modal sheets), now this Next.js version with real case-study pages.

## Files

```
app/layout.tsx             Root layout: fonts, metadata, <Providers>, <Nav>, <ContactPopover>
app/page.tsx               Home: hero + mosaic, one <WorkSection> per project, Play, About
app/[slug]/page.tsx        Case-study pages, one per project (generateStaticParams, dynamicParams = false)
app/work/page.tsx          /work/: every case study as a card grid (featured or not)
app/template.tsx           Page transition (opacity only — a transform would break fixed/sticky children)
app/not-found.tsx          404 (exported as out/404.html, which GitHub Pages serves)
app/globals.css            All styles. Tokens in :root, dark tokens in :root[data-theme="dark"]
app/fonts/                 Open Sauce Sans 400/600/700 (display type only, next/font/local; OFL licence in OFL.txt).
                           400 is a .woff on purpose: Fontsource's 400 .woff2 is really a Type 1 file and breaks the build
content/projects.ts        Every project: home-page info, media frames, case-study sections. Typed.
content/site.ts            Contact, nav tabs, hero tiles, Play items, experience, education, testimonials, "Also built"
components/                Nav, Providers (Lenis, Motion, shortcuts, shared UI state), Mosaic, SectionPager,
                           WorkSection, Frame, Play, About, ContactPopover, Reveal, Clock, Footer, Icons
components/case/           CaseStudy, Toc (sticky "On this page"), Figures (auto layout by image shape), Gallery (row + full-size viewer), YouTube
lib/useMedia.ts            Media-query hook (Reduce Motion, fine pointer)
public/img/                Images. img/*.jpg come from the portfolio PDF; img/work/*.webp are the GoWes/Feelo slides and the Alumni UI screens (`alumni-*.webp`, plus `-laptop` mockups with the clean screen pasted over the template placeholder)
scripts/optimize-images.mjs  Converts PNGs in public/img to WebP (npm run images)
app/icon.png, favicon.ico, apple-icon.png  Circular site icon cut from scripts/icon-source.jpg (crop set in the script);
                           replace the source or adjust CROP, then `node scripts/make-icons.mjs`.
                           Keep a favicon.ico: without it the browser's /favicon.ico request hits /[slug] and `next dev` shows a 500
.github/workflows/deploy.yml Builds and deploys to GitHub Pages on every push to main
README.md                  Human-facing notes (Indonesian)
```

## Commands

```bash
npm install
npm run dev          # http://localhost:3000 with hot reload
npm run build        # static export into out/
npm run start        # serve out/ locally to check the production build
npm run typecheck
npm run images       # after dropping new PNG exports into public/img
```

Deploy by merging into `main`; the GitHub Action builds and publishes. In the repo settings, Pages › Source must be **GitHub Actions**. Rafi prefers working on a branch, then merging through a pull request.

## Page anatomy

Home (`/`):

| id | Section | Notes |
| --- | --- | --- |
| `#home` | Hero | h1 statement, lede, meta (Jakarta · live WIB clock · "Open to new roles"), `<Mosaic>`: 7 tiles (`heroTiles`) on a 6-column grid of square cells, `wide` tiles take two; default order fills two rows (GoWes sq · Bahari wide · Bixbox sq · Feelo wide / Graphic Design wide · rakid wide · Wiradha wide; "Graphic Design" shows the Calorify and FUKI posters side by side, look `pair`). Visitors can drag to reorder (not saved) |
| `#work-1` … `#work-5` | Projects | From `featuredProjects` (projects with `featured: true`), in order; then `<WorkMore>` names the rest and links to /work/ with "View all projects". Info column + `.media` (wide frame + 2 frames). "View case study" and the media both link to `/<slug>/` |
| `#play` | Carousel | `playItems`: Calorify, FUKI Fasilkom UI, photography, with glass prev/next |
| `#about` | About | Story (+ portrait), Experience, Also built, Education, Kind words |
| `footer.closing` | Closing (home only, `components/Closing.tsx` via `Footer`; case studies use `<Footer compact />` = copyright line only) | "**Let’s create** something great together." with the verb swiping up through create → build → make → design; email + copy button; LinkedIn / GitHub / Instagram with brand marks; the runner mini game; copyright line. Kept compact so it doesn't dominate the page |

Case study (`/<slug>/`): eyebrow, h1, tagline, reading time (computed from the words, 200 wpm), facts (Year, Role, Stack, Scope), tags → cover frame → sticky table of contents + chapters in a fixed order (no numbers): **Overview → Problem → Research → Ideation → Design → Lessons** (`storyOrder` in `content/projects.ts`). Each chapter is a `Block` (`lead`, `body`, `points`, `question` for a "How might we" pull quote, `images` (an image's optional `label` shows as a pill bottom-left, zoomed out), `gallery` for a row of images that open full size in a viewer `<dialog>` (← → to step, Esc closes), `video` for a YouTube embed via youtube-nocookie.com that loads near the viewport and autoplays muted, except under reduced motion). An even number of `points` sits in two equal columns. `after` holds text and points shown below the chapter's images; `between` holds text shown between the gallery and the images (order: text → video → gallery → between → images → after). A gallery with one portrait image among landscape ones stacks the landscape ones on the left, the portrait filling the right. Two or more labelled images form a two-column grid; a squarish image in the same chapter (e.g. a colour palette) joins it on the left, spanning two rows, so image order matters. Overview always opens with `summary`. Empty chapters are skipped → "More work" (next project first).

**Adding a project** is one entry in `content/projects.ts` (put images in `public/img/`). The home section, pager dot, case-study page and "More work" card all follow. Optionally add a hero tile in `content/site.ts`.

Frame kinds: `cover` (full-bleed slide image), `contain` (device mockups on white, top-aligned), `device` (transparent device mockups, centred), `poster` (finished artwork shown whole as a card with space around it), `phones` (2–3 phone screens side by side). In case-study sections, `Figures` picks the layout from each image's shape (taller than 1.5× wide = phone screen; taller than wide = centred figure up to 560px), so set `w`/`h` correctly.

## Design rules (keep these)

1. **Two layers.** Liquid Glass (`.glass`, `.glass-strong`) is only for the floating functional layer:
   - the nav bar and its sliding `.tab-lens`
   - the section pager
   - the carousel buttons
   - the back button on case-study pages and the Contact popover
   - the pointer's drag lens, shown only while the pointer is over a draggable tile

   Content (tiles, frames, cards, captions, tags) uses opaque surfaces. Never put glass on content. Source: HIG `materials.md` › Liquid Glass.
2. **One accent.** Modern blue `--accent: #2563eb`, with white `--on-accent` text (5.17:1). Use it only for the primary action (Resume), the status dot and the Story highlight. Don't spread it. (It replaced the earlier lime `#ccf500` in Dec 2026 at Rafi's request.)
3. **Light by default, with a switch.** Rafi asked for light as the default and a light/dark switch in the nav (`components/ThemeSwitch.tsx`, `role="switch"`). The choice is saved in `localStorage["theme"]` and applied by the inline script in `lib/theme-script.ts` before first paint, so there's no flash. Theme lives on `<html data-theme>`; never use `prefers-color-scheme` for colours. Every color comes from the tokens in `:root` and their `[data-theme="dark"]` overrides; don't hard-code colors in components.
4. **Type.** The display face is Open Sauce Sans (headlines only). The hero follows charleshonig.design's scale: h1 regular 400 at `clamp(40px, 4.4vw, 68px)` with only the name in 700, lede in the display face at `clamp(20px, 1.95vw, 30px)` in `--label-2`, meta row at 16–20px. Body and controls use the system stack (`-apple-system`, SF Pro, Inter fallback). Body is 17px. Nothing below 12px.
5. **Contrast.** Body text ≥ 4.5:1, large text ≥ 3:1. Current values:
   - `--label-2` `#6e6e73` on `#f5f5f7` = 4.66:1
   - dark `#a1a1a6` on `#000` = 8.1:1
   - white on `--accent` `#2563eb` = 5.17:1; accent on `#f5f5f7` = 4.75:1, on `#000` = 4.06:1

   Re-check whenever a color changes.
6. **Targets.** Interactive elements are at least 44×44px on touch. Every icon-only button has an `aria-label`.
7. **Motion.** Motion is brief, purposeful and plays once. Easing is `--ease: cubic-bezier(.32,.72,0,1)`. Every animation must stop under `prefers-reduced-motion`.
8. **Accessibility settings.** Keep the `prefers-reduced-transparency` (glass becomes opaque) and `prefers-contrast: more` blocks working when adding new surfaces.
9. **Breakpoints.**
   - `max-width: 1100px`: single-column work sections and case-study hero, keycaps and the case-study table of contents hidden.
   - `max-width: 699.98px`: the top nav becomes a bottom glass tab bar, the pager is hidden, and on case-study pages the glass Back button replaces the mobile brand pill.

## Interactions

- Smooth scrolling with Lenis (off under reduced motion). Section jumps go through `useScrollToSection`.
- Live Jakarta clock (`<Clock>`, `Intl` with `Asia/Jakarta`).
- Glass specular highlight that follows the pointer (`--mx` / `--my` on `.glass`).
- Reveal-on-enter (`<Reveal>`, Motion `whileInView`, runs once).
- The current section moves the nav lens (Motion shared layout, `layoutId="tab-lens"`) and the active pager dot. On case-study pages the Work tab is current.
- Keyboard shortcuts: **H W P A** jump to sections (from a case study they navigate home first), **C** opens Contact. Ignored in inputs and open dialogs.
- Hero tiles reorder by drag and drop (dnd-kit): mouse drag after 6px, touch long-press (250ms), keyboard Space to pick up / arrows / Space to drop, Enter still opens the link. The order updates live and Motion `layout` animates the reflow; `DragOverlay` shows the lifted tile. Screen-reader announcements use tile names. Over a tile the site pointer becomes a glass lens labelled "Drag to reorder" (`data-cursor="drag"`, `data-cursor-label`); `<html data-dragging>` grows it during a drag. The click that can follow a drop is swallowed.
- Carousel prev/next buttons and arrow keys, with disabled states at the ends.
- Case-study pages: sticky table of contents highlights the section in view; Back returns to that project's section on the home page, or to /work/ for projects that aren't featured. On /work/ and case studies the Work tab is current.
- Page transition: a short fade on every route change.
- Contact popover: a `<dialog>` with a copy-email button and an `aria-live` status message.
- Pointer (`components/Cursor.tsx`), iPadOS-style, fine pointers only and off under reduced motion: translucent circle; snaps to small controls (≤480×80) as a highlight with slight parallax; grows over large links; I-beam over text; glass lens over `[data-cursor="drag"]`. It hides while a modal `<dialog>` is open (the top layer would cover it) and `html.has-cursor` hides the system cursor only while it's active.
- Story portrait (`components/Portrait.tsx`): a two-card photo stack (the back card rests fully hidden behind the front one). Hover shuffles it: the front card is pushed the way the mouse is moving (enter from top → down, from bottom → up), tilts, tucks behind, and the back card comes forward; leaving shuffles back the same way. Cards have `pointer-events: none` so a swinging card can't re-trigger hover. Pointer label "Shuffle photos" (`data-cursor-label`). Focus and tap shuffle too.
- Closing verb: swipes up every 2.4s (old word out the top, new in from below); the clipped box eases its width to the word, measured from hidden copies. Static under reduced motion. Screen readers get one fixed sentence.
- Mini game (`components/RunnerGame.tsx`): canvas endless runner with an original side-view pixel runner (leaning, arms bent, two-frame stride) crossing a Jakarta skyline (with Monas). Cones on the ground; birds from 120 points at three heights (low: jump, mid: duck, high: pass). Space / ↑ / tap to start and jump; hold ↓ or S (swipe down on touch) to duck, which also fast-falls in the air. Keys are only captured while the game is on screen and focus isn't on a control. High score in `localStorage["runner-hi"]`. Colours come from `--label`, so it follows the theme. Pauses off-screen.
- Light/dark switch in the nav: the knob position comes from CSS (`[data-theme]`), so it's correct before hydration; the page cross-fades with the View Transitions API (skipped under reduced motion).

## Content facts (don't invent)

- **Experience:**
  - Apple Developer Academy @ BINUS, Product Designer, Mar–Dec 2026
  - kumparan, Product Designer Intern, Jun 2025–Feb 2026
  - UI Directorate of Career Development & Alumni Relations, Data Tracer Study Intern, May 2024–Mar 2025
  - APP Group Sinarmas, UI/UX Designer Intern, Sep–Dec 2024
  - SOKO Financial, UI/UX Designer Intern, Apr–Jul 2024
  - Calorify.id, Creative Media Designer, Jul 2023–Jan 2024
- **Education:** Universitas Indonesia, B.Sc. Information Systems (Faculty of Computer Science), 2021–2025. Rafi confirmed Information Systems via his LinkedIn and GitHub. Thesis: competency-map visualisation of Indonesian CS lecturers, designed with UCD.
- **Story (About):** two paragraphs condensed from Rafi's LinkedIn About. Photos: `portrait-academy.jpg` (default) and `portrait-graduation.jpg` (on hover/tap).
- **Contact:** rafirf109@gmail.com · +62 812-8537-4194 · linkedin.com/in/rafirasendryafavian · instagram.com/rafi.favian · github.com/Papiann
- **Resume:** https://drive.google.com/file/d/1IVFD2FvqgqlDSTTVQGOuyEpYtfzoa3QN/view?usp=sharing
- **Testimonials:** the three quotes (Haikal Izzanour, Brian Chang, Syukra Wahyu) come from Rafi's Framer site. Don't add new ones.
- Don't add fake metrics, visitor counters or an "Ask AI" feature without a real backend.

## Known issues / TODO

- [ ] Replace the `public/img/*` images, which come from a compressed PDF, with full-resolution Figma exports (keep the file names).
- [ ] Rafi should proofread the project copy for Bixbox, Alumni UI, GAWE-IN and Wiradha (it was written from his CV and portfolio PDF).
- [ ] rakid (Dec 2026, first on the home page) comes from Rafi's notes, the rekad App Figma file (Archive iterations, Design System page), the two POCs, the rakid repo's specs and the posters. Ideation runs POC 1 (balance) → metaphor concepts → POC 2 (canteen) → concept tests (Hello Motion High School, SMPN 11 Kota Tangerang Selatan, IGRIME, Academy mentors). The Bonjour networking and the fastlane pipeline are credited to the team, since the repo has them under another teammate. Rafi to confirm his own part, the pilot findings, and add Lessons.
- [ ] Case studies are short. Only Bahari has Lessons (drafted from the thesis defence deck, Rafi to proofread); GoWes and Feelo lack Research and Ideation; Alumni UI and GAWE-IN lack Problem. Bixbox's case study comes from its Figma file (Brainstorm, Wireframe, Prototype pages); internal slides and admin screens with account data are described in text, not shown. Wiradha's case study comes from the team's Project Documentation PDF (B03 · Arkadia, v1.1). `content/projects.ts` has `TODO(Rafi)` notes per project.
- [ ] Possible case studies from the GitHub profile with no images yet: iBrag, KitaADEM (listed under "Also built"). Bahari became a case study (Dec 2026) from its Figma file and Rafi's thesis summary; screens showing real lecturers' names, photos or emails stay out.
- [ ] Old URLs (`/about/`, `/portfolio/gowes/`, …) now show the 404 page.
- [ ] Optional: an og:image.
- [ ] After changes, check desktop (1440×900), tablet (1000px) and phone (390×844), in light and dark, plus reduced motion and reduced transparency.
